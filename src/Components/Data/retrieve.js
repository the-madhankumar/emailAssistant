// retrieve.js
const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');
const { google } = require('googleapis');


const SCOPES = [
    'https://mail.google.com/',
];
const TOKEN_PATH = path.join(process.cwd(), 'token.json');
const CREDENTIALS_PATH = path.join(process.cwd(), 'credentials.json');

let oauth2Client;

async function loadOAuth2Client() {
    if (oauth2Client) return oauth2Client;

    const content = await fs.readFile(CREDENTIALS_PATH);
    const keys = JSON.parse(content);
    const { client_id, client_secret, redirect_uris } = keys.web;

    oauth2Client = new google.auth.OAuth2(
        client_id,
        client_secret,
        redirect_uris[0] // e.g. 'http://localhost:5000/oauth2callback'
    );

    // Load token if exists
    if (fsSync.existsSync(TOKEN_PATH)) {
        const token = await fs.readFile(TOKEN_PATH);
        oauth2Client.setCredentials(JSON.parse(token));
    }

    return oauth2Client;
}

function getAuthUrl() {
    if (!oauth2Client) throw new Error('OAuth2Client not initialized');
    return oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: SCOPES,
        prompt: 'consent',
    });
}

async function setCredentialsFromCode(code) {
    if (!oauth2Client) await loadOAuth2Client();
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);
    await fs.writeFile(TOKEN_PATH, JSON.stringify(tokens));
    return tokens;
}

async function getUserEmail() {
    if (!oauth2Client) await loadOAuth2Client();
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });
    const profile = await gmail.users.getProfile({ userId: 'me' });
    return profile.data.emailAddress;
}

async function listUnreadEmails() {
    if (!oauth2Client) await loadOAuth2Client();
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });
    const res = await gmail.users.messages.list({
        userId: 'me',
        q: 'is:unread',
        maxResults: 10,
    });

    if (!res.data.messages) return [];

    let emailData = [];

    for (const msg of res.data.messages) {
        const message = await gmail.users.messages.get({ userId: 'me', id: msg.id });
        const headers = message.data.payload.headers;
        const subject = headers.find(h => h.name === 'Subject')?.value || '(No subject)';
        const from = headers.find(h => h.name === 'From')?.value || '(Unknown sender)';
        const date = headers.find(h => h.name === 'Date')?.value || '(No date)';

        let body = '';
        if (message.data.payload.parts) {
            const part = message.data.payload.parts.find(p => p.mimeType === 'text/plain');
            if (part?.body?.data) {
                body = Buffer.from(part.body.data, 'base64').toString('utf8');
            }
        } else if (message.data.payload.body?.data) {
            body = Buffer.from(message.data.payload.body.data, 'base64').toString('utf8');
        }

        emailData.push({ from, subject, date, body });
    }

    const filePath = path.join(process.cwd(), 'unreadEmails.json');
    fsSync.writeFileSync(filePath, JSON.stringify(emailData, null, 2), 'utf8');
    console.log(`📁 Email data saved to ${filePath}`);

    return emailData;
}

function logout() {
    if (fsSync.existsSync(TOKEN_PATH)) {
        fsSync.unlinkSync(TOKEN_PATH);
        oauth2Client = null;
        return true;
    }
    return false;
}

module.exports = {
    loadOAuth2Client,
    getAuthUrl,
    setCredentialsFromCode,
    getUserEmail,
    listUnreadEmails,
    logout,
};


import React, { Component } from "react";
import ContainerItem from "./ContainerItem";
import Display from "../Display/index";
import './index.css';

class DisplayEmails extends Component {
    constructor(props) {
        super(props);
        this.state = {
            visibleEmails: [],
            animationStarted: false,
            fullEmails: [],
            showDisplay: false,
        };
    }

    componentDidUpdate(prevProps) {
        if (this.props.fetching && !prevProps.fetching && !this.state.animationStarted) {
            this.setState({ animationStarted: true, visibleEmails: [], fullEmails: [] }, this.showEmailsOneByOne);
        }
    }

    showEmailsOneByOne = () => {
        const { emails } = this.props;

        emails.forEach((item, index) => {
            setTimeout(() => {
                const newItem = { ...item, completed: false };
                this.setState((prevState) => ({
                    visibleEmails: [...prevState.visibleEmails, newItem],
                    fullEmails: [...prevState.fullEmails, newItem]
                }));
            }, index * 500);
        });
    };

    completed = (id) => {
        this.setState((prevState) => {
            const updatedVisible = prevState.visibleEmails.map((item) =>
                item.id === id ? { ...item, completed: true } : item
            );
            const updatedFull = prevState.fullEmails.map((item) =>
                item.id === id ? { ...item, completed: true } : item
            );
            return {
                visibleEmails: updatedVisible,
                fullEmails: updatedFull
            };
        });
    };

    completedList = () => {
        this.setState((prevState) => ({
            visibleEmails: prevState.fullEmails.filter((item) => item.completed)
        }));
    };

    notCompleted = () => {
        this.setState((prevState) => ({
            visibleEmails: prevState.fullEmails.filter((item) => !item.completed)
        }));
    };

    showAll = () => {
        this.setState((prevState) => ({
            visibleEmails: [...prevState.fullEmails]
        }));
    };

    toggleDisplay = () => {
        this.setState((prevState) => ({
            showDisplay: !prevState.showDisplay
        }));
    };

    render() {
        const { fetching } = this.props;
        const { visibleEmails, fullEmails, showDisplay } = this.state;

        const completedCount = fullEmails.filter(item => item.completed).length;
        const notCompletedCount = fullEmails.filter(item => !item.completed).length;

        return (
            <div className="main">
                <div className="button-container">
                    <button className="segregate" onClick={this.toggleDisplay}>
                        {showDisplay && fetching ? 'Segregate' : 'Display'}
                    </button>
                </div>

                {showDisplay && fetching ? (
                    <Display />
                ) : (
                    fetching ? (
                        <div className="email-list">
                            <div className="filter-section">
                                <button className="filter-button completed" onClick={this.completedList}>
                                    ✅ Completed <span className="count-badge">{completedCount}</span>
                                </button>
                                <button className="filter-button not-completed" onClick={this.notCompleted}>
                                    ❌ Not Completed <span className="count-badge">{notCompletedCount}</span>
                                </button>
                                <button className="filter-button all" onClick={this.showAll}>
                                    📋 Show All <span className="count-badge">{fullEmails.length}</span>
                                </button>
                            </div>
                            {visibleEmails.map((item) => (
                                <ContainerItem
                                    key={item.id}
                                    item={item}
                                    doAction={() => this.completed(item.id)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="image-container">
                            <img
                                src="https://tse2.mm.bing.net/th/id/OIP.3vwSl2HNBnDvKieP-hxTBQHaFl"
                                alt="No emails to display"
                            />
                        </div>
                    )
                )}
            </div>
        );
    }
}

export default DisplayEmails;

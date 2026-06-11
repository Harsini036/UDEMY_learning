import React from "react";
//every class child of react.component
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 5 };

    this.handleDecrement = this.handleDecrement.bind(this);
    this.handleIncrement = this.handleIncrement.bind(this);
  }

  //handle function as class methods
  handleDecrement() {
    //console.log(this);
    this.setState((curState) => {
      return { count: curState.count - 1 };
    });
    //this.setState({ count: 10 });
  }

  handleIncrement() {
    //console.log(this);
    this.setState((curState) => {
      return { count: curState.count + 1 };
    });
    //this.setState({ count: 10 });
  }
  //function body of component
  render() {
    const date = new Date("june 21 2026");
    date.setDate(date.getDate() + this.state.count);
    return (
      <div>
        <button onClick={this.handleDecrement}>-</button>
        <span>
          {date.toDateString()} [{this.state.count}]
        </span>
        <button onClick={this.handleIncrement}>+</button>
      </div>
    );
  }
}

export default Counter;

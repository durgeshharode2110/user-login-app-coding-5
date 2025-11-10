import {Component} from 'react'

import Login from '../Login/index'

import Logout from '../Logout/index'

import Message from '../Message/index'

import './index.css'

class Home extends Component {
  state = {isLogged: false}

  changeStatus = () => {
    const {isLogged} = this.state
    if (isLogged === false) {
      this.setState(() => ({isLogged: true}))
    } else {
      this.setState(() => ({isLogged: false}))
    }
  }

  render() {
    const {isLogged} = this.state
    return (
      <div className="Home-pg-bg">
        <div className="login-card">
          <div className="login-details">
            {isLogged === false ? (
              <Message message="Please Login" />
            ) : (
              <Message message="Welcome User" />
            )}
            {isLogged === false ? (
              <Login makechange={this.changeStatus} />
            ) : (
              <Logout makechange={this.changeStatus} />
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default Home

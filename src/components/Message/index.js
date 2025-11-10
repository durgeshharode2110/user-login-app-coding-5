import './index.css'

const Message = props => {
  const {message} = props
  return <h1 className="login-heading">{`${message}`}</h1>
}

export default Message

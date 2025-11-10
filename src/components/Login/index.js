import './index.css'

const Login = props => {
  const {makechange} = props
  return (
    <button className="login-button" onClick={makechange}>
      Login
    </button>
  )
}

export default Login

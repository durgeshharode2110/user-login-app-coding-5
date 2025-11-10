import './index.css'

const Login = props => {
  const {makechange} = props
  return (
    <button className="login-button" onClick={makechange}>
      Logout
    </button>
  )
}

export default Login

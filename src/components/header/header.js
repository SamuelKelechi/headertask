import Logo from '../images/logo.jpg'
const header = () => {
  return (
    <div>
        <header className='header-contain'>
      <img src={Logo} className='logo' />
      <div className='nav-holder'>
        <a href='' >Home</a>
        <a href='' >About</a>
        <a href='' >Contact</a>
        <a href='' >Donate</a>
        <div>Welcome</div>
        Another Banger
      </div>
    </header>
    </div>
  )
}

export default header
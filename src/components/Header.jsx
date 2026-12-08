import logo from '../../src/assets/img/logo.png'

const Header = () => {
    return (
        <header id='header'>
            <div className='container'>
                <div className='header'>
                    <img src={logo} alt="Logo" />
                    <nav className='header__nav'>
                        <a href="#">+996 555 922 522</a>
                        <a href="#">Услуги</a>
                        <a href="#">О нас</a>
                        <a href="#">Почему мы?</a>
                        <a href="#">Прайс</a>
                        <a href="#">Контакты</a>
                    </nav>
                </div>
            </div>
        </header>
    )
}
export default Header;
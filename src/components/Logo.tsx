import logoImg from '../assets/logo.svg';

const Logo = () => {
  return (
    <a href="/">
      <img src={logoImg} alt="logo" className="logo" />
    </a>
  );
};

export default Logo;

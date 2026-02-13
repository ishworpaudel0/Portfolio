import './Header.css'
interface HeaderProps {
    title: string;
    description: string;
}
const Header = ({title, description}: HeaderProps) => {
    return(
        <div className='Header-component'>
            <h1 className='Header-title'>{title}</h1>
            <p className='Header-description'>{description}</p>
        </div>
    )

}
export default Header;
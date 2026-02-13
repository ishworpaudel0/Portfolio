import './Home.css';
import Header from '../components/Header';
import profilePhoto from '../assets/ishwor.jpeg'; 

const Home = () => {
    return (
        <div className='home-container'>
            <Header 
                title="Welcome to My Portfolio" 
                description="Built with React and TypeScript" 
            />
            
           
                <h2 className="user-name">Hi, I'm Ishwor</h2>
                <img 
                    src={profilePhoto} 
                    alt="My Profile" 
                    className="profile-img" 
                />
            
        </div>
    );
}

export default Home;
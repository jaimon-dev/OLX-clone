import './Header.css';
import OlxLogo from '../../assets/OlxLogo';
import Search from '../../assets/Search';
import Arrow from '../../assets/Arrow';
import SellButton from '../../assets/SellButton';
import SellButtonPlus from '../../assets/SellButtonPlus';
import { useContext, useState } from 'react';
import { auth } from '../../Firebase/config';
import { signOut } from 'firebase/auth';
import { FirebaseContext } from '../../Store/firebaseContext';
import { useNavigate } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';

function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useContext(FirebaseContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      await signOut(auth);
    } catch (error) {
      console.log('user logout failed');
    }
  }

  const handleSearch = ()=>{
    if(!searchTerm.trim()){
      searchParams.delete('search');
      setSearchParams(searchTerm);
      return;
    }
    setSearchParams({
      search: searchTerm.trim()
    });
  }

  return (
    <div className="headerParentDiv">
      <div className="headerChildDiv">
        <div className="brandName">
          <OlxLogo></OlxLogo>
        </div>
        <div className="placeSearch">
          <Search></Search>
          <input type="text" />
          <Arrow></Arrow>
        </div>
        <div className="productSearch">
          <div className="input">
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e)=>{
                if(e.key == 'Enter'){
                  handleSearch();
                }
              }}
              type="text"
              placeholder="Find car,mobile phone and more..."
            />
          </div>
          <div className="searchAction" onClick={handleSearch}>
            <Search color="#ffffff"></Search>
          </div>
        </div>
        <div className="language">
          <span> ENGLISH </span>
          <Arrow></Arrow>
        </div>
        <div className="loginPage">
          {user ?
            <span onClick={handleSubmit}>Logout</span>
            :
            <span onClick={() => navigate("/login", { replace: true })}>Login</span>
          }
          <hr />
        </div>

        <div className="sellMenu">
          <SellButton ></SellButton>
          <div className="sellMenuContent" >
            <SellButtonPlus></SellButtonPlus>
            <span onClick={() => navigate('/upload', { replace: true })}>SELL</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;

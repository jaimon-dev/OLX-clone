
import { auth } from '../../Firebase/config';
import Logo from '../../olx-logo.png';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useState, useContext } from 'react';
import { FirebaseContext } from '../../Store/firebaseContext';
import { db } from '../../Firebase/config';
import { replace, useNavigate } from 'react-router-dom';
import './Signup.css';
import { setDoc, doc } from 'firebase/firestore';




export default function Signup() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const firebase = useContext(FirebaseContext);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await createUserWithEmailAndPassword(auth, email, password)

      const uid = data.user.uid;

      await setDoc(doc(db, "users", uid), {
        name: name,
        phone: phone,
        email: email
      })
      console.log("user signed successfully")
      navigate('/', { replace: true });
    } catch (error) {
      console.log(error)
    }

  }
  return (
    <div>
      <div className="signupParentDiv">
        <img width="200px" height="200px" src={Logo}></img>
        <form onSubmit={handleSubmit}>
          <label htmlFor="fname">Username</label>
          <br />
          <input
            className="input"
            type="text"
            id="fname"
            name="name"
            value={name}
            onChange={(e) => { setName(e.target.value) }}

          />
          <br />
          <label htmlFor="fname">Email</label>
          <br />
          <input
            className="input"
            type="email"
            id="fname"
            value={email}
            onChange={(e) => { setEmail(e.target.value) }}
            name="email"

          />
          <br />
          <label htmlFor="lname">Phone</label>
          <br />
          <input
            className="input"
            type="number"
            id="lname"
            value={phone}
            onChange={(e) => { setPhone(e.target.value) }}
            name="phone"

          />
          <br />
          <label htmlFor="lname">Password</label>
          <br />
          <input
            className="input"
            type="password"
            id="lname"
            name="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value) }}

          />
          <br />
          <br />
          <button>Signup</button>
        </form>
        <a>Login</a>
      </div>
    </div>
  );
}

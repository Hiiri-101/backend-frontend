import { useState } from "react";
import { login } from '../features/users/userSlice';
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { ToastContainer, toast } from 'react-toastify';

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const {email, password} = formData

  const onSubmit = (e) => {
    e.preventDefault()

    if (!password || !email) {
      toast.error('Syötä tarvittavat tiedot', {
        position: "bottom-center"
      })
      return
    }

    dispatch(login(formData))

    toast.success("Kirjautuminen onnistui", {
      position: "bottom-center"
    })

    setTimeout(() => {navigate("/")}, 2500)
  }

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <>
      <ToastContainer autoClose={2000} />
      <form onSubmit={onSubmit} className="add-form">
        <h2>Kirjaudu</h2>

        <div className="form-control">
          <label htmlFor="name">Sähköposti</label>
          <input
            type="text"
            name="email"
            value={email}
            placeholder="Syötä sähköposti"
            onChange={onChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="password">Salasana</label>
          <input
            type="password"
            name="password"
            value={password}
            placeholder="Syötä salasana"
            onChange={onChange}
          />
        </div>

        <button type="submit" className="btn btn-block">Kirjaudu</button>

      </form>
    </>
  )
}
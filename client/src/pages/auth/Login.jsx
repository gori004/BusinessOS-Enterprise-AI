import { useState } from "react";

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { loginUser } from "../../services/authService";
import { loginSuccess } from "../../redux/slices/authSlice";

const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = await loginUser(form);

            

            // Save JWT token
            if (data.token) {
                localStorage.setItem("token", data.token);
            }

            // Save user
            if (data.user) {
                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );
            }

            // Redux
            dispatch(loginSuccess(data));

            toast.success("Login Successful");

            navigate("/");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    return (

        <div
            style={{
                width: "350px",
                margin: "100px auto"
            }}
        >

            <h2>BusinessOS Login</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                />

                <br />
                <br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                />

                <br />
                <br />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>

    );

};

export default Login;
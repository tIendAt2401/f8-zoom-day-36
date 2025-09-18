import { BrowserRouter, HashRouter, Route, Routes } from "react-router-dom";
import DefaultLayout from "../../layouts/DefaultLayout";
import Home from "../../pages/Home";
import About from "../../pages/About";
import Contact from "../../pages/Contact";
import Posts from "../../pages/Posts";
import PostDetail from "../../pages/PostDetail";
import Privacy from "../../pages/Privacy";
import AuthLayout from "../../layouts/AuthLayout";
import Login from "../../pages/Login";
import Register from "../../pages/Register";
import AdminLayout from "../../layouts/AdminLayout";
import Dashboard from "../../pages/Dashboard";
import Users from "../../pages/Users";
import Settings from "../../pages/Settings";

function AppRoutes(){
    return (
        <HashRouter>
            <Routes>
                <Route element={<DefaultLayout/>}>
                    <Route index element={<Home/>}/>
                    <Route path="about" element={<About/>}/>
                    <Route path="posts" element={<Posts/>}/>
                    <Route path="posts/:id" element={<PostDetail/>}/>
                    <Route path="contact" element={<Contact/>}/>
                    <Route path="privacy" element={<Privacy/>}/>
                </Route>
                <Route element={<AuthLayout/>}>
                    <Route path="login" element={<Login/>}/>
                    <Route path="register" element={<Register/>}/>
                </Route>
                <Route path="/admin" element={<AdminLayout/>}>
                    <Route index element={<Dashboard/>}/>
                    <Route path="users" element={<Users/>}/>
                    <Route path="settings" element={<Settings/>}/>
                </Route>
            </Routes>
        </HashRouter>
    )
}
export default AppRoutes;
import React, {useState} from 'react';
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router'
import {connect} from 'react-redux'

import AddObjectPage from "./pages/add-object-page/AddObjectPage";
import AllObjectPage from "./pages/all-object-page/AllObjectPage";
import CategoriesPage from "./pages/categories/CategoriesPage";
import SignInPage from "./pages/sign-in-page/SignInPage";
import ResetPasswordPage from "./pages/reset-password-page/ResetPasswordPage";
import ShowAside from "./components/aside/ShowAside";
import './App.css';

const App = props => {
    const [showAside, setShowAside] = useState(true)
    return (
        <div className="app">
            <Router>
                {
                    !localStorage.getItem('access_token') ? <Routes>
                        <Route path={'/login/*'} element={<SignInPage/>}/>
                        <Route path={'/reset_password/*'} element={<ResetPasswordPage/>}/>
                        <Route path="*" element={<Navigate to="/login" replace/>}/>
                    </Routes> : <>
                        <ShowAside show={showAside} setShow={setShowAside}/>
                        <Routes>
                            <Route
                                path={'/add_object/*'}
                                element={<AddObjectPage
                                    width={showAside ? '80%' : '100%'}
                                    margin={showAside ? '0 0 5vh 18vw' : '0 0 5vh 7vw'}
                                />}
                            />
                            <Route
                                path={'/all_objects/*'}
                                element={<AllObjectPage
                                    width={showAside ? '80%' : '90%'}
                                    margin={showAside ? '0 0 5vh 18vw' : '0 0 5vh 7vw'}
                                />}
                            />
                            <Route
                                path={'/categories/*'}
                                element={<CategoriesPage
                                    width={showAside ? '80%' : '90%'}
                                    margin={showAside ? '0 0 5vh 18vw' : '0 0 5vh 7vw'}
                                />}
                            />
                            <Route path="*" element={<Navigate to="/all_objects" replace/>}/>
                        </Routes>
                    </>
                }
            </Router>
        </div>
    )
}

const mapStateToProps = state => ({
    user: state.user.loginSuccess
})

export default connect(mapStateToProps)(App);

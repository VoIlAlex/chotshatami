import React from 'react'
import {useLocation, useNavigate} from 'react-router'

// Gives a component the props location and history.push(path, state)
const withRouter = Component => props => {
    const location = useLocation()
    const navigate = useNavigate()
    const history = {push: (path, state) => navigate(path, {state})}

    return <Component {...props} location={location} history={history}/>
}

export default withRouter

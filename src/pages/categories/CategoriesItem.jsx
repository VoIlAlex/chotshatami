import React from 'react'
import {Link} from 'react-router'

import './categories-item.css'

const CategoriesItem = props => {
    return (
        <div className="categories-item">
            <h5><Link to={'/add_object'} state={{
                additionalCategory: props.category,
                mainCategory: props.categoryName
            }}>{props.category}</Link></h5>
        </div>
    )
}

export default CategoriesItem
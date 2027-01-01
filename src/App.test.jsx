import React from 'react'
import {Provider} from 'react-redux'
import {cleanup, render, screen} from '@testing-library/react'
import {afterEach, expect, test} from 'vitest'

import App from './App'
import store from './redux/store'

afterEach(cleanup)

test('shows the login form to a visitor without a token', () => {
    localStorage.clear()
    render(<Provider store={store}><App/></Provider>)

    expect(window.location.pathname).toBe('/login')
    expect(screen.getByText('Логин')).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Войти'})).toBeInTheDocument()
})

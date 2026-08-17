import api from '../../api/axios'
import { clearcart } from '../reducers/cartSlice'
import { clearCurrentUser, loaduser, setCurrentUser } from '../reducers/userSlice'

export const getCurrentUser = () => {
  try {
    const savedUser = localStorage.getItem('activeUser')
    return savedUser ? JSON.parse(savedUser) : null
  } catch (error) {
    console.error('Failed to read active user:', error)
    return null
  }
}

export const asyncregisteruser = (user) => async (dispatch) => {
  const existingUsersRes = await api.get('/users')
  const exists = existingUsersRes.data.some(
    (item) => item.username.toLowerCase() === user.username.toLowerCase()
  )

  if (exists) {
    throw new Error('This username already exists. Please choose another one.')
  }

  const response = await api.post('/users', user)
  const refreshedUsers = await api.get('/users')
  dispatch(loaduser(refreshedUsers.data))
  dispatch(setCurrentUser(response.data))
  localStorage.setItem('activeUser', JSON.stringify(response.data))
  return response.data
}

export const asyncloginuser = (credentials) => async (dispatch) => {
  const usersRes = await api.get('/users')
  const matchedUser = usersRes.data.find(
    (user) =>
      user.username.toLowerCase() === credentials.username.toLowerCase() &&
      user.password === credentials.password
  )

  if (!matchedUser) {
    throw new Error('Invalid username or password')
  }

  dispatch(setCurrentUser(matchedUser))
  localStorage.setItem('activeUser', JSON.stringify(matchedUser))
  return matchedUser
}

export const asynclogoutuser = () => async (dispatch) => {
  localStorage.removeItem('activeUser')
  dispatch(clearCurrentUser())
  dispatch(clearcart())
  return true
}

export const asynccurrentuser = () => (dispatch) => {
  const currentUser = getCurrentUser()
  dispatch(setCurrentUser(currentUser))
  return currentUser
}

export const asyncgetusers = () => async (dispatch) => {
  const response = await api.get('/users')
  dispatch(loaduser(response.data))
}
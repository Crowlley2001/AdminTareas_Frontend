import api from "@/lib/axios"
import { userSchema, type checkPasswordForm, type ConfirmToken, type ForgotPasswordForm, type NewPasswordForm, type requestConfirmationCodeForm, type UserLoginForm, type UserRegistrationForm } from "@/types"
import{ isAxiosError } from "axios" 

const getErrorMessage = (error: unknown) => {
    if (isAxiosError(error)) {
        const apiMessage = error.response?.data?.error
        if (typeof apiMessage === 'string' && apiMessage.trim()) {
            return apiMessage
        }

        if (!error.response) {
            return 'No se pudo conectar con el servidor'
        }
    }

    return 'Ocurrió un error inesperado'
}



export async function createAccount(formData: UserRegistrationForm){
    try{
        const url = '/auth/create-account'
        const { data } = await api.post<string>(url, formData)
        return data

    }catch(error){
        throw new Error(getErrorMessage(error))
    }
}


export async function confirmAccount(formData: ConfirmToken){
    try{
        const url = '/auth/confirm-account'
        const { data } = await api.post<string>(url, formData)
        return data

    }catch(error){
        throw new Error(getErrorMessage(error))
    }
}


export async function requestConfirmationCode(formData: requestConfirmationCodeForm){
    try{
        const url = '/auth/request-code'
        const { data } = await api.post<string>(url, formData)
        return data

    }catch(error){
        throw new Error(getErrorMessage(error))
    }
}


export async function authenticateUser(formData: UserLoginForm){
    try{
        const url = '/auth/login'
        const { data } = await api.post<string>(url, formData)
        localStorage.setItem('AUTH_TOKEN', data)
        return data

    }catch(error){
        throw new Error(getErrorMessage(error))
    }
}


export async function forgotPassword(formData: ForgotPasswordForm){
    try{
        const url = '/auth/forgot-password'
        const { data } = await api.post<string>(url, formData)
        return data

    }catch(error){
        throw new Error(getErrorMessage(error))
    }
}



export async function validateToken(formData: ConfirmToken){
    try{
        const url = '/auth/validate-token'
        const { data } = await api.post<string>(url, formData)
        return data

    }catch(error){
        throw new Error(getErrorMessage(error))
    }
}




export async function updatePasswordWithToken({formData, token}: {formData: NewPasswordForm, token : ConfirmToken['token']}){
    try{
        const url = `/auth/update-password/${token}`
        const { data } = await api.post<string>(url, formData)
        return data

    }catch(error){
        throw new Error(getErrorMessage(error))
    }
}

export async function getUser(){
    try {
      const {data} = await api('/auth/user')
      const response = userSchema.safeParse(data)
      if(response.success){
       return response.data
      }
      
    } catch(error) {
        throw new Error(getErrorMessage(error))
    }
}


export async function checkPassword(
  formData: checkPasswordForm
) {
  try {
    const url = '/auth/check-password'
    const { data } = await api.post<string>(url, formData)

    return data
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

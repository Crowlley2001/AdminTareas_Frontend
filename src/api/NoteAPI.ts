import api from '@/lib/axios'
import type {
  Note,
  NoteFormData,
  Project,
  Task,
  UserProfileForm
} from '@/types'
import { isAxiosError } from 'axios'

type NoteAPIType = {
  formData: NoteFormData
  projectId: Project['_id']
  taskId: Task['_id']
  noteId: Note['_id']
}

export async function createNote({
  projectId,
  taskId,
  formData
}: Pick<
  NoteAPIType,
  'projectId' | 'taskId' | 'formData'
>) {
  try {
    const url = `/projects/${projectId}/tasks/${taskId}/notes`

    const { data } = await api.post<string>(url, formData)

    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(
        error.response.data.error || 'No se pudo crear la nota'
      )
    }

    throw new Error('No se pudo conectar con el servidor')
  }
}

export async function deleteNote({
  projectId,
  taskId,
  noteId
}: Pick<
  NoteAPIType,
  'projectId' | 'taskId' | 'noteId'
>) {
  try {
    const url =
      `/projects/${projectId}/tasks/${taskId}/notes/${noteId}`

    const { data } = await api.delete<string>(url)

    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(
        error.response.data.error || 'No se pudo eliminar la nota'
      )
    }

    throw new Error('No se pudo conectar con el servidor')
  }
}


export async function updateProfile(formData: UserProfileForm) {
    try {
        const { data } = await api.put<string>('/auth/profile', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
        throw new Error('No se pudo conectar con el servidor')
    }
}
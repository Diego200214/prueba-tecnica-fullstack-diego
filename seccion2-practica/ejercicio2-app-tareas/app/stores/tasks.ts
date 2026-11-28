
import { defineStore } from 'pinia'

export interface Task {
  id: number
  titulo: string
  descripcion: string
  completado: boolean
  fechaCreacion: string
}

export const useTasksStore = defineStore('tasks', {
  state: () => ({
    tasks: [] as Task[],
    loading: false
  }),

  actions: {
    async getTasks() {
      this.loading = true

      try {
        this.tasks = await $fetch<Task[]>('http://localhost:3000/tasks', {
          headers: {
            'x-token': 'mi-token-secreto'
          }
        })
      } catch (error) {
        console.error('Error al consultar las tareas:', error)
      } finally {
        this.loading = false
      }
    },

    async createTask(titulo: string, descripcion: string) {
      try {
        await $fetch('http://localhost:3000/tasks', {
          method: 'POST',
          headers: {
            'x-token': 'mi-token-secreto'
          },
          body: {
            titulo,
            descripcion
          }
        })

        await this.getTasks()
      } catch (error) {
        console.error('Error al crear la tarea:', error)
      }
    },

async updateTask(id: number, completado: boolean) {
  try {
    await $fetch(`http://localhost:3000/tasks/${id}`, {
      method: 'PATCH',
      headers: {
        'x-token': 'mi-token-secreto'
      },
      body: {
        completado
      }
    })

    await this.getTasks()
  } catch (error) {
    console.error('Error al actualizar la tarea:', error)
  }
},

async editTask(id: number, titulo: string, descripcion: string) {
  try {
    await $fetch(`http://localhost:3000/tasks/${id}`, {
      method: 'PATCH',
      headers: {
        'x-token': 'mi-token-secreto'
      },
      body: {
        titulo,
        descripcion
      }
    })

    await this.getTasks()
  } catch (error) {
    console.error('Error al editar la tarea:', error)
  }
},

async deleteTask(id: number) {
  try {
    await $fetch(`http://localhost:3000/tasks/${id}`, {
      method: 'DELETE',
      headers: {
        'x-token': 'mi-token-secreto'
      }
    })

    await this.getTasks()
  } catch (error) {
    console.error('Error al eliminar la tarea:', error)
  }
}


  }
  
})

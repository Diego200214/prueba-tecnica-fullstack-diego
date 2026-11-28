
<template>
  <main class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-8 col-lg-7">
        <h1 class="text-center mb-2">Lista de tareas</h1>
        <p class="text-center text-muted mb-4">
          Organiza y administra tus actividades
        </p>

        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title mb-3">Nueva tarea</h5>

            <form @submit.prevent="addTask">
              <div class="mb-3">
                <label class="form-label">Título</label>
                <input
                  v-model="titulo"
                  type="text"
                  class="form-control"
                  placeholder="Escribe el título de tu tarea"
                  required
                >
              </div>

              <div class="mb-3">
                <label class="form-label">Descripción</label>
                <textarea
                  v-model="descripcion"
                  class="form-control"
                  rows="3"
                  placeholder="Describe tu tarea"
                ></textarea>
              </div>

              <button type="submit" class="btn btn-primary w-100">
                Agregar tarea
              </button>
            </form>
          </div>
        </div>

        <div class="mt-4">
          <h5>Mis tareas</h5>

          <p v-if="tasksStore.loading" class="text-muted">
            Cargando tareas...
          </p>

          <p v-else-if="tasksStore.tasks.length === 0" class="text-muted">
            No hay tareas registradas.
          </p>

          <div
            v-for="task in tasksStore.tasks"
            :key="task.id"
            class="card mb-2"
          >
            <div class="card-body">
  <h5>{{ task.titulo }}</h5>
  <p>{{ task.descripcion }}</p>

  <span>
    {{ task.completado ? 'Completada' : 'Pendiente' }}
  </span>

  <button
    type="button"
    class="btn btn-success btn-sm ms-2"
    @click="tasksStore.updateTask(task.id, !task.completado)"
  >
    {{ task.completado ? 'Marcar pendiente' : 'Completar tarea' }}
  </button>
</div>
<button
  type="button"
  class="btn btn-danger btn-sm ms-2"
  @click="tasksStore.deleteTask(task.id)"
>
  Eliminar
</button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTasksStore } from '~/stores/tasks'

const tasksStore = useTasksStore()

const titulo = ref('')
const descripcion = ref('')

async function addTask() {
  await tasksStore.createTask(titulo.value, descripcion.value)

  titulo.value = ''
  descripcion.value = ''
}

onMounted(() => {
  tasksStore.getTasks()
})
</script>

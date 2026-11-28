
<template>
  <main class="container py-5 app-container">
    <div class="row justify-content-center">
      <div class="col-md-8 col-lg-7">
      <div class="text-center mb-4">
        <h1 class="fw-bold text-primary">Lista de Tareas</h1>
        <p class="text-muted">
          Organiza tu vida y sigue soñando.
        </p>
      </div>


        <div class="card shadow-sm border-0 rounded-4">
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
            class="card mb-3 shadow-sm border-0 rounded-3 task-card"
          >
            <div class="card-body">

              <div v-if="editingTaskId === task.id">
                <div class="mb-2">
                  <label class="form-label">Título</label>
                  <input
                    v-model="editTitulo"
                    type="text"
                    class="form-control"
                    required
                  >
                </div>

                <div class="mb-2">
                  <label class="form-label">Descripción</label>
                  <textarea
                    v-model="editDescripcion"
                    class="form-control"
                    rows="2"
                  ></textarea>
                </div>

                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  @click="saveEdit"
                >
                  Guardar cambios
                </button>

                <button
                  type="button"
                  class="btn btn-secondary btn-sm ms-2"
                  @click="cancelEdit"
                >
                  Cancelar
                </button>
              </div>

              <div v-else>
                <h5>{{ task.titulo }}</h5>
                <p>{{ task.descripcion }}</p>
              </div>

              <div class="mt-2">
                <span
  class="badge"
  :class="task.completado ? 'bg-success' : 'bg-warning text-dark'"
>
  {{ task.completado ? 'Completada' : 'Pendiente' }}
</span>

                <button
                  type="button"
                  class="btn btn-success btn-sm ms-2"
                  @click="tasksStore.updateTask(task.id, !task.completado)"
                >
                  {{ task.completado ? 'Marcar pendiente' : 'Completar tarea' }}
                </button>

                <button
                  type="button"
                  class="btn btn-warning btn-sm ms-2"
                  @click="startEdit(task)"
                >
                  Editar
                </button>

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

const editingTaskId = ref<number | null>(null)
const editTitulo = ref('')
const editDescripcion = ref('')

function startEdit(task: (typeof tasksStore.tasks)[number]) {
  editingTaskId.value = task.id
  editTitulo.value = task.titulo
  editDescripcion.value = task.descripcion
}

function cancelEdit() {
  editingTaskId.value = null
  editTitulo.value = ''
  editDescripcion.value = ''
}

async function saveEdit() {
  if (!editTitulo.value.trim()) {
    alert('El título es obligatorio')
    return
  }

  await tasksStore.editTask(
    editingTaskId.value!,
    editTitulo.value,
    editDescripcion.value
  )

  cancelEdit()
}

async function addTask() {
  await tasksStore.createTask(titulo.value, descripcion.value)

  titulo.value = ''
  descripcion.value = ''
}

onMounted(() => {
  tasksStore.getTasks()
})


</script>

<style scoped>
.app-container {
  max-width: 850px;
  min-height: 100vh;
  padding: 35px;
  background-color: #f1f5f9;
  border-radius: 16px;
}

.task-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border-left: 4px solid #0d6efd !important;
}

.task-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08) !important;
}

.form-control {
  border-radius: 8px;
  padding: 10px;
}

.btn {
  border-radius: 8px;
  font-weight: 500;
}

.card {
  background-color: #ffffff;
}
</style>
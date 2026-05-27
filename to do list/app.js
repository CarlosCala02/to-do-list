const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    
    const nuevaTarea   = ref('');
    const filtroActual = ref('todas');
    const tareas       = ref([
      { id: 1, texto: 'Ejemplo: comprar leche', completada: false },
      { id: 2, texto: 'Ejemplo: hacer ejercicio', completada: true  },
    ]);

    const filtros = [
      { valor: 'todas',      etiqueta: 'Todas'      },
      { valor: 'pendientes', etiqueta: 'Pendientes' },
      { valor: 'completadas',etiqueta: 'Completadas'},
    ];

    
    const tareasFiltradas = computed(() => {
      if (filtroActual.value === 'pendientes')
        return tareas.value.filter(t => !t.completada);
      if (filtroActual.value === 'completadas')
        return tareas.value.filter(t => t.completada);
      return tareas.value;
    });

    const tareasPendientes = computed(
      () => tareas.value.filter(t => !t.completada).length
    );

    const hayCompletadas = computed(
      () => tareas.value.some(t => t.completada)
    );


    function agregarTarea() {
      const texto = nuevaTarea.value.trim();
      if (!texto) return;

      tareas.value.push({
        id: Date.now(),
        texto,
        completada: false,
      });
      nuevaTarea.value = '';
    }

    function eliminarTarea(id) {
      tareas.value = tareas.value.filter(t => t.id !== id);
    }

    function toggleTarea(id) {
      const tarea = tareas.value.find(t => t.id === id);
      if (tarea) tarea.completada = !tarea.completada;
    }

    function limpiarCompletadas() {
      tareas.value = tareas.value.filter(t => !t.completada);
    }

    
    return {
      nuevaTarea,
      filtroActual,
      tareas,
      filtros,
      tareasFiltradas,
      tareasPendientes,
      hayCompletadas,
      agregarTarea,
      eliminarTarea,
      toggleTarea,
      limpiarCompletadas,
    };
  },
}).mount('#app');
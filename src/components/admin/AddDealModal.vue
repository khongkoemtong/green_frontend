<template>
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      
      <!-- Header -->
      <div class="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
        <h3 class="text-2xl font-bold">Add New Deal</h3>
        <p class="text-green-100 text-sm mt-1">
          Create a special promotional offer
        </p>
      </div>

      <!-- Body -->
      <div class="p-6 space-y-4">
        <!-- Title -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            Deal Title *
          </label>
          <input
            type="text"
            v-model="form.title"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
            placeholder="e.g. Super Sale 2025"
          />
        </div>

        <!-- Discount -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            Discount Percentage *
          </label>
          <input
            type="number"
            v-model="form.discount_percentage"
            min="0"
            max="100"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
            placeholder="e.g. 50"
          />
        </div>

        <!-- Description -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            Description
          </label>
          <textarea
            v-model="form.description"
            rows="3"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
            placeholder="Describe your deal..."
          />
        </div>

        <!-- Dates -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Start Date
            </label>
            <input
              type="date"
              v-model="form.start_date"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              End Date
            </label>
            <input
              type="date"
              v-model="form.end_date"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <!-- Status -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            Status
          </label>
          <select
            v-model="form.status"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="scheduled">Scheduled</option>
          </select>
        </div>

        <!-- Buttons -->
        <div class="flex gap-4 pt-4">
          <button
            @click="close"
            class="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold"
          >
            Cancel
          </button>
          <button
            @click="submit"
            class="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-semibold"
          >
            Create Deal
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

/* props for v-model:show */
const props = defineProps({
  show: Boolean
})

const emit = defineEmits(['update:show', 'deal-added'])

const form = reactive({
  title: '',
  discount_percentage: '',
  description: '',
  start_date: '',
  end_date: '',
  status: 'active'
})

const close = () => {
  emit('update:show', false)
}

const submit = async () => {
  try {
    await fetch('http://127.0.0.1:8000/api/deals/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })

    emit('deal-added')
    emit('update:show', false)

    // reset form (traditional good habit)
    form.title = ''
    form.discount_percentage = ''
    form.description = ''
    form.start_date = ''
    form.end_date = ''
    form.status = 'active'

  } catch (err) {
    console.error('Failed to create deal', err)
  }
}
</script>

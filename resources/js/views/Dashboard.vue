<template>
    <div class="min-h-screen bg-gray-100 p-8">
        <h1 class="text-3xl font-bold mb-8">Admin Dashboard</h1>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div class="bg-white rounded-lg shadow p-6 flex items-center">
                <div class="bg-blue-100 p-3 rounded-full mr-4">
                    <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" stroke-width="2"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M3 3h18M9 3v18m6-18v18M3 9h18M3 15h18" />
                    </svg>
                </div>
                <div>
                    <div class="text-2xl font-semibold">1,250</div>
                    <div class="text-gray-500">Total Orders</div>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow p-6 flex items-center">
                <div class="bg-green-100 p-3 rounded-full mr-4">
                    <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" stroke-width="2"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M12 8c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3zm0 0V4m0 7v7" />
                    </svg>
                </div>
                <div>
                    <div class="text-2xl font-semibold">$32,400</div>
                    <div class="text-gray-500">Revenue</div>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow p-6 flex items-center">
                <div class="bg-yellow-100 p-3 rounded-full mr-4">
                    <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" stroke-width="2"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M17 20h5v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2h5" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                </div>
                <div>
                    <div class="text-2xl font-semibold">320</div>
                    <div class="text-gray-500">Customers</div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-white rounded-lg shadow p-6">
                <h2 class="text-xl font-semibold mb-4">Recent Orders</h2>
                <table class="min-w-full">
                    <thead>
                        <tr>
                            <th class="text-left py-2">Order ID</th>
                            <th class="text-left py-2">Customer</th>
                            <th class="text-left py-2">Amount</th>
                            <th class="text-left py-2">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="order in recentOrders" :key="order.id" class="border-t">
                            <td class="py-2">{{ order.id }}</td>
                            <td class="py-2">{{ order.customer }}</td>
                            <td class="py-2">${{ order.amount }}</td>
                            <td class="py-2">
                                <span
                                    :class="order.status === 'Completed' ? 'text-green-600' : 'text-yellow-600'">
                                    {{ order.status }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="bg-white rounded-lg shadow p-6">
                <h2 class="text-xl font-semibold mb-4">Top Products</h2>
                <ul>
                    <li v-for="product in topProducts" :key="product.id" class="flex justify-between py-2 border-t">
                        <span>{{ product.name }}</span>
                        <span class="font-semibold">{{ product.sales }} sold</span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const recentOrders = ref([
    { id: 'ORD-1001', customer: 'Alice', amount: 120, status: 'Completed' },
    { id: 'ORD-1002', customer: 'Bob', amount: 80, status: 'Pending' },
    { id: 'ORD-1003', customer: 'Charlie', amount: 200, status: 'Completed' },
    { id: 'ORD-1004', customer: 'Diana', amount: 150, status: 'Pending' },
])

const topProducts = ref([
    { id: 1, name: 'Wireless Headphones', sales: 320 },
    { id: 2, name: 'Smart Watch', sales: 210 },
    { id: 3, name: 'Bluetooth Speaker', sales: 180 },
])
</script>
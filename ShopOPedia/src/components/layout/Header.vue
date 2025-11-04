<template>
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
        <img src="../../assets/logo.png" alt="shopOPedia" style="width:40px" class="mx-3" />
        <a class="navbar-brand" href="#">Navbar</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto">
            <li class="nav-item">
                <router-link class="nav-link active" aria-current="page" :to="{name: APP_ROUTE_NAMES.HOME}">Home</router-link>
            </li>
            <li class="nav-item">
                <router-link class="nav-link active" aria-current="page" :to="{name: APP_ROUTE_NAMES.PRODUCT_LIST}">Product</router-link>
            </li>
            <li class="nav-item">
                <router-link class="nav-link active" aria-current="page" :to="{name: APP_ROUTE_NAMES.CONTACT_US}">Contact us</router-link>
            </li>
        </ul>
        <ul class="d-flex nav-bar nav">
            <li class="nav-link" v-if="authStore.isAuthenticated">
                {{ authStore.user?.email }}
            </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="bi bi-laptop"></i>
                    </a>
                    <ul class="dropdown-menu">
                        <li>
                            <button class="dropdown-item" @click="themeStore.setTheme('light')"><i class="bi bi-brightness-high-fill"> Light</i></button>
                        </li>
                        <li>
                            <button class="dropdown-item" @click="themeStore.setTheme('dark')"><i class="bi bi-moon-stars-fill"> Dark</i></button>
                        </li>
                    </ul>
                </li>
            <li class="nav-item">
                <router-link class="nav-link active" v-if="!authStore.isAuthenticated"
                  aria-current="page" 
                  :to="{name: APP_ROUTE_NAMES.SIGN_IN}">Sign In</router-link>
            </li>
            <li class="nav-item">
                <router-link class="nav-link active" v-if="!authStore.isAuthenticated" 
                  aria-current="page" 
                  :to="{name: APP_ROUTE_NAMES.SIGN_UP}">Sign Up</router-link>
            </li>
            <li class="nav-item" v-if="authStore.isAuthenticated">
                <button class="nav-link" @click="handleSignOut()">Sign Out</button>
            </li>
            </ul>   
        </div>
    </div>
    </nav>

</template>

<script setup>
    import { APP_ROUTE_NAMES } from '@/constants/routesName';
    import {useRouter} from "vue-router";
    import { useThemeStore } from '@/stores/themeStore';
    import { useAuthStore } from '@/stores/authStore';
    
    const authStore = useAuthStore();
    const router = useRouter();
    const themeStore = useThemeStore();

    function handleSignOut(){
        authStore.signOutUser();
        console.log(authStore.isAuthenticated);
        router.push({name: APP_ROUTE_NAMES.HOME});
        console.log("Signing out!")
    }

</script>
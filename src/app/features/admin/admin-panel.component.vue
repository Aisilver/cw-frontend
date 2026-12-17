<script lang="ts" src="./admin-panel.component.ts"></script>


<template>
    <panelStructureComponent :navigation="Navigations">
        <RouterView :key="$route.fullPath"/>
    </panelStructureComponent>
</template> 
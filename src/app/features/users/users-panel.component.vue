<script lang="ts" src="./users-panel.component.ts"></script>

<template>
    <panelStructureComponent :navigation="getNavigation()">
        <RouterView :key="$route.fullPath"/>
    </panelStructureComponent>
</template> 
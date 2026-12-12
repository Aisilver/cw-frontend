<style scoped lang="scss" src="./lesson-availability-view.modal.scss"></style>
<script lang="ts" src="./lesson-availability-view.modal.ts"></script>

<template>
    <main lesson-availability-component>
        <loader-component ref="Loader">
            <template #content>
                <main id="main">
                    
                    <header>
                        <h4>{{ lesson.type }} Availabilty</h4>
                        <p>Check available spaces for this activity.</p>
                    </header>
                    
                    <hr>
                    
                    <section>
                        <b>{{ lesson.name }}</b>

                        <div>
                            <icon-component name="location"/>

                            <p>{{ deseralize(lesson.location) }}</p>
                        </div>

                        <section class="display">
                            <header>
                                <b>Space Availabilty</b>

                                <p :class="{active: hasAvailabilty}">{{ hasAvailabilty ? 'Available' : 'Not Available' }}</p>
                            </header>

                            <section class="space-details">
                                <div class="avail-spaces">
                                    <b>{{ SpacesPurchased }}</b>

                                    <p>Spaces purchased</p>
                                </div>

                                <div class="total-spaces">
                                    <b>{{ availableSpaces }}</b>

                                    <p>Available spaces</p>
                                </div>
                            </section>

                            <div class="line-chart">
                                <div class="line" :style="{width: OccupancyPercentage + '%'}"></div>
                            </div>

                            <div class="mini-data">
                                <p>Total capacity <b>{{ lesson.totalSpaces }}</b></p>

                                <p>{{ OccupancyPercentage }}% Occupied</p>
                            </div>

                            <div class="info">
                                <icon-component name="circle-question"/> 
                                
                                <p>Availability may change as new enrolments are made.</p>
                            </div>
                        </section>
                        
                    </section>

                    <footer>
                        <button @click="$props.onClose()">Close</button>
                    </footer>
                </main>
            </template>
        </loader-component>
    </main>
</template>
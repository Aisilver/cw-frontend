<style scoped lang="scss" src="./users-view-details.component.scss"></style>
<script lang="ts" src="./users-view-details.component.ts"></script>

<template>
  <main users-view-details-component>
    <header>
      <userPodComponent :acct="Accoont" :size="profileImgSize" />

      <div class="info">
        <b>{{ userDetails?.firstName }} {{ userDetails?.middleName }} {{ userDetails?.lastName }}</b>

        <p>+44 {{ userDetails?.phoneNumber }}</p>

        <span>{{ role }}</span>
      </div>
    </header>

    <section class="personal-details">
      <b>Personal Information</b>

      <section>
        <ul>
          <li>
            <p>First name</p>
            <b>{{ userDetails?.firstName }}</b>
          </li>

          <li>
            <p>Phone number</p>
            <b>+44 {{ userDetails?.phoneNumber }}</b>
          </li>

          <li>
            <p>Gender</p>

            <b>{{ userDetails?.gender }}</b>
          </li>
        </ul>

        <ul>
          <li>
            <p>Last name</p>
            <b>{{ userDetails?.lastName }}</b>
          </li>

          <li>
            <p>Account type</p>
            <b>{{ Accoont.type }}</b>
          </li>

          <li>
            <p>Joined at</p>
            <b>{{ JoinedAt }}</b>
          </li>
        </ul>
      </section>
    </section>

    <section class="parent" v-if="isAdependant">
      <b>Parent</b>

      <acctCasketComponent :accountId="parentId" v-slot="{acct, user}">
        <div id="parent_content"  @click="AccountPicked(acct?._id)">
          <userPodComponent :acct="acct" :size="45"/>

          <b>{{ user?.firstName }}  {{ user?.lastName }}</b>
        </div>
      </acctCasketComponent>
    </section>

    <section class="my-kids" v-if="isParent">
      <header>
        <b>Children</b>

        <p>{{ Accoont.myKids?.length }} Kids</p>
      </header>

      <ul v-if="hasKids">
        <li v-for="kid in Accoont.myKids" :key="kid._id" >
          <acctCasketComponent :accountId="kid.accountId" v-slot="{acct, user}">
            <div id="child_content" @click="AccountPicked(acct?._id)">
              <userPodComponent :acct="acct" :size="45"/>
            
              <b>{{ user?.firstName }}  {{ user?.lastName }}</b>
            </div>
          </acctCasketComponent>
        </li>
      </ul>

      <div class="empty" v-if="!hasKids">No Kids</div>
    </section>

    <section class="enrollments" v-if="isStudent || isTeacher">
      <header>
        <b>{{ isStudent ? 'Enrollments' : 'Teacher lessons' }}</b>

        <p>{{ Accoont.myEnrolments?.length }} Lessons</p>
      </header>

      <ul v-if="hasProductRelations">
        <li v-for="enrol in getProductRelationShips" @click="ProductPicked(enrol.productId)">
          <lessonListViewComponent :productId="enrol.productId" />
        </li>
      </ul>

      <div class="empty" v-if="!hasProductRelations">No Enrollments</div>
    </section>

    <section class="orders" v-if="canHaveOrders && isAnAdmin">
      <header>
        <b>Orders</b>

        <p>{{ Accoont.myOrders?.length }} Orders</p>
      </header>

      <ul v-if="hasOrders">
        <li v-for="order in Accoont.myOrders">
            <orderListViewComponent :order="order"/>
        </li>
      </ul>

      <div class="empty" v-if="!hasOrders">No Orders</div>
    </section>
  </main>
</template>

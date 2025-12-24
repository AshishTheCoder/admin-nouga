import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { LoginComponent } from './shared/login/login.component';
import { ForgotPasswordComponent } from './shared/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './shared/reset-password/reset-password.component';
import { ProfileComponent } from './layout/profile/profile.component';
import { EditProfileComponent } from './layout/edit-profile/edit-profile.component';
import { ChangePasswordComponent } from './layout/change-password/change-password.component';
import { UserManagementComponent } from './layout/user-management/user-management.component';
import { BussinessUserManagementComponent } from './layout/bussiness-user-management/bussiness-user-management.component';
import { BussinessCategoryManagementComponent } from './layout/bussiness-category-management/bussiness-category-management.component';
import { BussinessUsersRegistrationRequestComponent } from './layout/bussiness-users-registration-request/bussiness-users-registration-request.component';
import { UtiliityCategoryManagementComponent } from './layout/utiliity-category-management/utiliity-category-management.component';
import { TransferCategoryManagementComponent } from './layout/transfer-category-management/transfer-category-management.component';
import { TransactionWalletComponent } from './layout/transaction-wallet/transaction-wallet.component';
import { TransactionMoneyTransferComponent } from './layout/transaction-money-transfer/transaction-money-transfer.component';
import { TransactionMetroScanningComponent } from './layout/transaction-metro-scanning/transaction-metro-scanning.component';
import { TransactionUtilityBillComponent } from './layout/transaction-utility-bill/transaction-utility-bill.component';
import { ReportManagementComponent } from './layout/report-management/report-management.component';
import { DemoVideoManagementComponent } from './layout/demo-video-management/demo-video-management.component';
import { NotificationsComponent } from './layout/notifications/notifications.component';
import { SupportManagementComponent } from './layout/support-management/support-management.component';
import { CoachUserManagementComponent } from './layout/coach-user-management/coach-user-management.component';
import { CourseManagementComponent } from './layout/course-management/course-management.component';
import { ViewCoachUserMgmtComponent } from './layout/view-coach-user-mgmt/view-coach-user-mgmt.component';
import { BookingManagementComponent } from './layout/booking-management/booking-management.component';
import { SessionManagementComponent } from './layout/session-management/session-management.component';
// import { StaticContentComponent } from './layout/static-content/static-content.component';
import { PostManagementComponent } from './layout/post-management/post-management.component';
import { SettingManagementComponent } from './layout/setting-management/setting-management.component';
import { EarningManagementComponent } from './layout/earning-management/earning-management.component';
import { SignUpComponent } from './shared/sign-up/sign-up.component';

const routes: Routes = ([
  { path:'', redirectTo:'login', pathMatch:'full' },
  { path:'login', component: LoginComponent },
  { path:'sign-up', component: SignUpComponent },
  { path:'forgot-password', component: ForgotPasswordComponent },
  { path:'reset-password', component: ResetPasswordComponent },
  { path:'dashboard', component: DashboardComponent },
  { path:'profile', component: ProfileComponent },
  { path:'edit-profile', component: EditProfileComponent },
  { path:'change-password', component: ChangePasswordComponent },
  { path:'user-management', component: UserManagementComponent },
  { path:'setting-management', component: SettingManagementComponent },
  { path:'earning-management', component: EarningManagementComponent },
  { path:'bussiness-user-management', component: BussinessUserManagementComponent },
  { path:'bussiness-category-management', component: BussinessCategoryManagementComponent },
  { path:'bussiness-users-registration-request', component: BussinessUsersRegistrationRequestComponent },
  { path:'utiliity-category-management', component: UtiliityCategoryManagementComponent },
  { path:'transfer-category-management', component: TransferCategoryManagementComponent },
  { path:'transaction-wallet', component: TransactionWalletComponent },
  { path:'transaction-money-transfer', component: TransactionMoneyTransferComponent },
  { path:'transaction-metro-scanning', component: TransactionMetroScanningComponent },
  { path:'transaction-utility-bill', component: TransactionUtilityBillComponent },
  { path:'report-management', component: ReportManagementComponent },
  { path:'demo-video-management', component: DemoVideoManagementComponent },
  { path:'notification', component: NotificationsComponent },
  { path:'support-management', component: SupportManagementComponent },
  { path:'coach-user-management', component: CoachUserManagementComponent },
  { path:'course-management', component: CourseManagementComponent},
  { path:'view-coach-user-mgmt', component:ViewCoachUserMgmtComponent},
  { path:'bookingManagement', component:BookingManagementComponent},
  { path:'sessionManagement', component:SessionManagementComponent},
  { path:'postManagement', component: PostManagementComponent },
]);

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

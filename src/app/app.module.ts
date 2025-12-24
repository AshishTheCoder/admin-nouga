import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { ChartsModule } from 'ng2-charts';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './services/auth.interceptor';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './common/header/header.component';
import { FooterComponent } from './common/footer/footer.component';
import { LoginComponent } from './shared/login/login.component';
import { ForgotPasswordComponent } from './shared/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './shared/reset-password/reset-password.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { AccountsComponent } from './layout/accounts/accounts.component';
import { NotificationsComponent } from './layout/notifications/notifications.component';
import { ProfileComponent } from './layout/profile/profile.component';
import { EditProfileComponent } from './layout/edit-profile/edit-profile.component';
import { ChangePasswordComponent } from './layout/change-password/change-password.component';
import { UserManagementComponent } from './layout/user-management/user-management.component';
import { BussinessUserManagementComponent } from './layout/bussiness-user-management/bussiness-user-management.component';
import { BussinessCategoryManagementComponent } from './layout/bussiness-category-management/bussiness-category-management.component';
import { BussinessUsersRegistrationRequestComponent } from './layout/bussiness-users-registration-request/bussiness-users-registration-request.component';
import { UtiliityCategoryManagementComponent } from './layout/utiliity-category-management/utiliity-category-management.component';
import { TransferCategoryManagementComponent } from './layout/transfer-category-management/transfer-category-management.component';
import { ReportManagementComponent } from './layout/report-management/report-management.component';
import { DemoVideoManagementComponent } from './layout/demo-video-management/demo-video-management.component';
import { SupportManagementComponent } from './layout/support-management/support-management.component';
import { TransactionWalletComponent } from './layout/transaction-wallet/transaction-wallet.component';
import { TransactionMoneyTransferComponent } from './layout/transaction-money-transfer/transaction-money-transfer.component';
import { TransactionMetroScanningComponent } from './layout/transaction-metro-scanning/transaction-metro-scanning.component';
import { TransactionUtilityBillComponent } from './layout/transaction-utility-bill/transaction-utility-bill.component';
import { SessionManagementComponent } from './layout/session-management/session-management.component';
// import { StaticContentComponent } from './layout/static-content/static-content.component';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, MatSortModule,MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material';
import { MatFormFieldModule, MatExpansionModule,MatInputModule } from '@angular/material';
import { MatDialogModule } from "@angular/material/dialog";
import { MatDatepickerModule } from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material';
import { MatMomentDateModule } from "@angular/material-moment-adapter";
import { CoachUserManagementComponent } from './layout/coach-user-management/coach-user-management.component';
import { CourseManagementComponent } from './layout/course-management/course-management.component';
import { ViewCoachUserMgmtComponent } from './layout/view-coach-user-mgmt/view-coach-user-mgmt.component';
import { BookingManagementComponent } from './layout/booking-management/booking-management.component';
import { PostManagementComponent } from './layout/post-management/post-management.component';
import { LightboxModule } from 'ngx-lightbox';
import { SettingManagementComponent } from './layout/setting-management/setting-management.component';
import { EarningManagementComponent } from './layout/earning-management/earning-management.component';
import { ExportAsModule } from 'ngx-export-as';
import { SignUpComponent } from './shared/sign-up/sign-up.component';
import { MustMatchDirective } from './services/mustMatch.directive';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    LoginComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent,
    DashboardComponent,
    EarningManagementComponent,
    AccountsComponent,
    NotificationsComponent,
    ProfileComponent,
    EditProfileComponent,
    ChangePasswordComponent,
    UserManagementComponent,
    SettingManagementComponent,
    BussinessUserManagementComponent,
    BussinessCategoryManagementComponent,
    BussinessUsersRegistrationRequestComponent,
    UtiliityCategoryManagementComponent,
    TransferCategoryManagementComponent,
    ReportManagementComponent,
    DemoVideoManagementComponent,
    SupportManagementComponent,
    TransactionWalletComponent,
    TransactionMoneyTransferComponent,
    TransactionMetroScanningComponent,
    TransactionUtilityBillComponent,
    CoachUserManagementComponent,
    CourseManagementComponent,
    ViewCoachUserMgmtComponent,
    BookingManagementComponent,
    SessionManagementComponent,
    PostManagementComponent,
    SignUpComponent,
    MustMatchDirective
    // StaticContentComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ChartsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MatTableModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatInputModule,
    MatDialogModule,
    MatSortModule,
    MatDatepickerModule,
    MatExpansionModule,
    MatNativeDateModule,
    MatMomentDateModule,
    ExportAsModule,
    LightboxModule,
    NgxIntlTelInputModule,
    NgMultiSelectDropDownModule.forRoot(),
    ToastrModule.forRoot()
    
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  },,{ provide: MAT_DATE_LOCALE, useValue: 'en-GB' }],
  bootstrap: [AppComponent]
})
export class AppModule { }

import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders, HttpClientModule } from '@angular/common/http';
import { environment } from '../../environments/environment';


@Injectable({
    providedIn: 'root'
})

export class ApiService {


    environment: any = environment;

    constructor(private http: HttpClient) { }

    login(data) {
        debugger
        return this.http.post('api/admin/login', data);
    }
    
    updateProfile(data){
        return this.http.post('api/admin/update/profile', data);
    }
    forgetPassword(data){
        return this.http.post('api/admin/forget/password', data);
    }
    resetPassword(data){
        return this.http.post('api/admin/reset/password', data);
    }
    changePassword(data) {
        return this.http.put('api/admin/change/password', data);
    }
    userList(id) {
        debugger
        return this.http.get(`api/admin/users/list/${id}`);
    }
    userMentorList(id) {
        debugger
        return this.http.get(`api/admin/users/mentorlist/${id}`);
    }
    userBookingMentorList(id) {
        debugger
        return this.http.get(`api/admin/getMentorBookingsList/${id}`);
    }
    toogleUserStatus(id,data) {
        debugger
        return this.http.post(`api/admin/users/change/status/${id}`,data);
    }
    deleteUser(id){
        return this.http.delete(`api/admin/user/delete/${id}`);
    }
    courseList() {
        debugger
        return this.http.get('api/admin/course/list');
    }
    subCourseList(id) {
        debugger
        return this.http.get(`api/admin/get/subcourse/${id}`);
    }
    addCourse(data) {
        debugger
        return this.http.post('api/admin/add/course',data);
    }
    updateCourse(id,data) {
        debugger
        return this.http.put(`api/admin/update/course/${id}`,data);
    }
    deleteCourse(id){
        return this.http.delete(`api/admin/course/delete/${id}`);
    }
    deleteBooking(id){
        return this.http.delete(`api/admin/booking/delete/${id}`);
    }
    getBookings(id){
        return this.http.get(`api/admin/getBookings/${id}`);
    }
    getStudentsSession(){
        return this.http.get('api/admin/getStudents');
    }
    getPostList() {
        debugger
        return this.http.get('api/admin/post/list');
    }
    addPost(data) {
        debugger
        return this.http.post('api/admin/add/post',data);
    }
    updatePost(id,data) {
        debugger
        return this.http.put(`api/admin/update/post/${id}`,data);
    }
    deletePost(id){
        debugger
        return this.http.delete(`api/admin/post/delete/${id}`);
    }
    tooglePostStatus(id,data) {
        debugger
        return this.http.post(`api/admin/post/change/status/${id}`,data);
    }
    getDashboard() {
        debugger
        return this.http.get('api/admin/homeAdmin');
    }
    getTerms() {
        debugger
        return this.http.get('api/admin/get/terms');
    }
    updateTerms(id,data) {
        debugger
        return this.http.put(`api/admin/post/updateTerms/${id}`,data);
    }
    getCountries() {
        debugger
        return this.http.get('api/admin/get/country');
    }
    getLanguages() {
        debugger
        return this.http.get('api/admin/get/language');
    }
    updateProfileCoach(data) {
        debugger
        return this.http.post('api/admin/updateProfileCoach',data);
    }
}
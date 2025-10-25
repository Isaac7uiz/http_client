import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Post } from '../app.config';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  urlAPI = "https://jsonplaceholder.typicode.com/posts";

  constructor(private http: HttpClient){}


  async getPosts(): Promise<Post []> {
    return await firstValueFrom(this.http.get<Post[]>(this.urlAPI));
  }

  async crearPost(data:any) {
    await firstValueFrom(this.http.post(this.urlAPI,data))
  }

  async crearPost2(post:Post) {
    await firstValueFrom(this.http.post(this.urlAPI,post))
  }

  async crearPostAuth(data:any) {
    const token = "eaasdfñlknie"

    const headers = new HttpHeaders({
      "Authorization": `Bearer ${token}`
    })

    const options = {
      headers
    }

    await firstValueFrom(this.http.post(this.urlAPI,data,options))
  }
}

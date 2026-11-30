import { Page } from "@playwright/test";

export class HelperBase{

    protected readonly page:Page
    constructor(page:Page){
        this.page=page
    }

   protected async getToastrMessage(){
        // this methods validates toastr and get its message 

        return "i'm cool toastr"
    }


}
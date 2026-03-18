

/** Base URL: https://fsa-crud-2aa9294fe819.herokuapp.com/api/ 
 *  COHORT_CODE: 2601-FTB-CT-WEB-PT/
 *  specification: guests
*/
const BASE_URL = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/"
const COHORT = "2601-FTB-CT-WEB-PT/"
const API = BASE_URL + COHORT;

export async function GuestListAll(){
    try{
        const response = await fetch(API + "guests");
        const result = await response.json();
        return result.data;

    }catch(e){
        console.error(e);
        return([]);
    }
}

export async function GuestDetail(id){
    try{
        const response = await fetch(API + "guests/" + id );
        const result = await response.json();
        return result.data;
    }catch(e){
        console.error(e);
        return (null);
    }
}
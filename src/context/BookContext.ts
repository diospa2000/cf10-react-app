import {createContext} from 'react'

export interface Book{
    id:string,
    title:string,
    author:string,
    isFinished:boolean,
}

export const BookContext = createContext<Book[]>([
    {id: crypto.randomUUID(), title: "Έγκλημα και τιμωρία", author:"Ντοστογιέφσκι", isFinished: false },
    {id: crypto.randomUUID(), title: "Η Δίκη", author:"Κάφκα", isFinished: false},
    {id: crypto.randomUUID(), title: "1984", author:"Όργουελ", isFinished: false},
    {id: crypto.randomUUID(), title: "Η φάρμα των ζώων", author:"Όργουελ", isFinished: false},
    {id: crypto.randomUUID(), title: "Ο πύργος", author:"Κάφκα", isFinished: false},
    {id: crypto.randomUUID(), title: "Το υπόγειο", author:"Ντοστογιέφσκι", isFinished: false},

]);



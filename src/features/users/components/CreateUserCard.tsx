"use client";
import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import CreateUserForm from './CreateUserForm';

export default function CreateUserCard(){
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Card title= "Create a new user" className="w-200 flex flex-row justify-between p-4 ">


        {isOpen ? (
            <CreateUserForm />
        ) : (
            <Button onClick={() => setIsOpen(true)}>
            Create User
            </Button>
        )}
        </Card>
    )
}


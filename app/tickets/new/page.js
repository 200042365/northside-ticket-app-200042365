'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from '@/lib/supabase';
import { TextInput, Textarea, Select, Button, Title, Container, Stack } from "@mantine/core";
import { notifications } from '@mantine/notifications';


export default function NewTicketPage() {
    const router = useRouter();
    const [staffList, setStaffList] = useState([]);
    const [form, setForm] = useState({
        title: '',
        description: '',
        priority: 'Medium',
        status: 'Open',
        requester_id: '',
    });

    const [submitting, setSubmitting] = useState(false);


// LOAD staff for Requester Dropdown
    useEffect(() => {
        async function fetchStaff() {
            const { data, error } = await supabase
                .from('staff')
                .select('staff_id, full_name');
            
            if (error) {
                console.error('Error fetching staff: ', error);
            } else {
                setStaffList(data);
            }      
        }
        fetchStaff();
    }, []);


    async function handleSubmit(e) {
        e.preventDefault();
    // prevents the browser from reloading while it submits the ticket

    setSubmitting(true);

    const { error } = await supabase
        .from('tickets')
        .insert([form]);

    setSubmitting(false);
    
    if (error) {
        notifications.show({ 
            title: 'Error', 
            message: error.message, 
            color: 'red'});
    } else {
        notifications.show({
            title: 'Ticket Created :) ',
            message: 'Your ticket was saved. ',
            color: 'green',
        });
        router.push('/');
    }
}

return (
    <Container size="sm" py="x1">
        <Title order={2} mb="md">NEW Ticket</Title>

        <form onSubmit={handleSubmit}>
            <Stack>
                <TextInput
                label="Title"
                required
                minLength={3}
                maxLength={100}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
            />


            <Textarea
                label="Description"
                required
                maxLength={1000}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value})}
            />

            <Select
                label="Requester"
                required
                placeholder="Select a Staff Member"
                data={staffList.map((s) => ({ value: s.staff_id, label: s.full_name }))}
                value={form.requester_id}
                onChange={(value) => setForm({ ...form, requester_id: value})}    
            />

            <Select
                label="Priority"
                data={['Low', 'Medium', 'High']}
                value={form.priority}
                onChange={(value) => setForm({ ...form, priority: value})}
            />

            <Select
                label="Status"
                data={['Open', 'In Progress', 'Resolved', 'Closed']}
                value={form.status}
                onChange={(value) => setForm({ ...form, status: value})}
            />

            <Button type="submit" loading={submitting}>
                SAVE Ticket
            </Button>

        </Stack>
    </form>
    </Container>
);
}
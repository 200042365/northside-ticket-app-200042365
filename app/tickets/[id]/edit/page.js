'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { TextInput, Textarea, Select, Button, Title, Container, Stack, } from '@mantine/core';
import { notifications } from '@mantine/notifications';

export default function EditTicketPage({ params }) {
    const router = useRouter();
    const { id } = use(params);
    
    const [staffList, setStaffList] = useState([]);
    const [form, setForm] = useState(null);

    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        async function fetchData() {
            const [staffResult, ticketResult] = await Promise.all([
                supabase.from('staff').select('staff_id, full_name'),
                supabase.from('tickets').select('*').eq('ticket_id', id).single(),
            ]);

            if (staffResult.error || ticketResult.error) {
                console.error(staffResult.error || ticketResult.error);
                notifications.show({ title: 'Error', message: 'Could NOT load Tickets.', color: 'red'});
            } else {
                setStaffList(staffResult.data);
                setForm(ticketResult.data);
            }
            setLoading(false);
        }
        fetchData();
    }, [id]);

    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitting(true);


        const { error } = await supabase
        .from('tickets')
        .update({
            title: form.title,
            description: form.description,
            priority: form.priority,
            status: form.status,
            requester_id: form.requester_id,
            updated_at: new Date().toISOString(),
        })
        .eq('ticket_id', id);

    setSubmitting(false);

    if (error) {
        notifications.show({ title: 'ERROR', message: error.message, color: 'red'});
    } else {
        notifications.show({ title: 'Ticket Updated', message: 'Changes Saved.', color: 'green'});
        router.push(`/tickets/${id}`);
        }
    }

    if (loading) return <p> Loading Ticket. . .</p>;
    if (!form) return <p> Ticket NOT Found :( </p>;

    return (
        <Container size="sm" py="xl">
            <Title order={2} mb="md"> Edit Ticket </Title>

            <form onSubmit={handleSubmit}>
                <Stack>
                    <TextInput
                        label="Title"
                        required
                        minLength={3}
                        maxLength={100}
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value})}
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
                        data={staffList.map((s) => ({ value: s.staff_id, label: s.full_name }))}
                        value={form.requester_id}
                        onChange={(value) => setForm({ ...form, requester_id: value })}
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
                        SAVE Changes
                    </Button>
                    
                </Stack>
            </form>
        </Container>
    );
}
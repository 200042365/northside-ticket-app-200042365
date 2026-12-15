'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Container, Title, Text, Badge, Button, Group, Stack, Paper, } from "@mantine/core";
import { notifications } from "@mantine/notifications";

export default function TicketDetailPage({ params }) {
    const router = useRouter();
    const { id } = params;
    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        async function fetchTicket() {
            const { data, error } = await supabase
                .from('tickets')
                .select('*, staff(full_name)')
                .eq('ticket_id', id)
                .single();

            if (error) {
                console.error('Error fetching ticket: ', error);
                notifications.show({ title: 'ERROR', message: 'Ticket not found', color: 'red'});
            } else {
                setTicket(data);
            }
            setLoading(false);
        }

        fetchTicket();
    }, [id]);

    if (loading) return <p>Loading Ticket. . .</p>;
    if (!ticket) return <p> Ticket NOT found!</p>;


    return (
        <Container size="sm" py="x1">
            <Button variant="subtle" onClick={() => router.push('/')} mb="md">
                ← BACK to List
            </Button>

            <Paper withBorder p="lg" radius="md">
                <Stack gap="sm">
                    <Title order={2}>{ticket.title}</Title>

                    <Group>
                        <Badge color={ticket.status === 'Open' ? 'blue' : 'gray'}>
                            {ticket.status}
                        </Badge>
                        <Badge color="violet">{ticket.priority}</Badge>
                    </Group>

                    <Text size="sm" c="dimmed">
                        Requested by {ticket.staff?.full_name}
                    </Text>

                    <Text>{ticket.description}</Text>

                    <Group mt="md">
                        <Button onClick={() => router.push(`/tickets/${ticket.ticket_id}/edit`)}> EDIT </Button>
                        <Button color="red" variant="outline"> DELETE </Button>
                        {}
                    </Group>
                </Stack>
            </Paper>
        </Container>
    );
}
'use client';


import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import { Table, Badge, Button, Title, Container } from "@mantine/core";
import Link from 'next/link';



export default function TicketListPage() {
    const router = useRouter();
    const [tickets, setTickets] = useState([]);       // HOLD the Ticket once Loaded
    const [loading, setLoading] = useState(true);    // SHOWS loading message
 
    
    useEffect(() => {
        async function fetchTickets() {
            const { data, error } = await supabase
            .from('tickets')
            .select('*, staff(full_name)')  // JOIN: Pull the requesters' name as well
            .order('created_at', { ascending: false});


        if (error)  {
            console.error('Error Fetching TICKETS:  ', error);
        } else {
            console.log('Tickets loaded:', data);   // console debug\check
            setTickets(data);
        } 
        setLoading(false);
    } 

    fetchTickets();
    }, []);     // empty [] means "run once when the page loads"

    if (loading) return <p> Loading Tickets ....</p>;

    return (
        <Container size="lg" py="xl">
            <Title order={2} mb="md">Support Tickets</Title>

        <Button component={Link} href="/tickets/new" mb="md"> 
        + NEW ticket 
        </Button>

        <Table striped highlightOnHover>
            <Table.Thead>
                <Table.Tr>
                    <Table.Th> TITLE: </Table.Th>
                    <Table.Th> Requester: </Table.Th>
                    <Table.Th> Priority: </Table.Th>
                    <Table.Th> Status: </Table.Th>
                </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
                {tickets.map((ticket) => (
                    <Table.Tr
                        key={ticket.ticket_id}
                        onClick={() => router.push(`/tickets/${ticket.ticket_id}`)}
                        style={{ cursor: "pointer"}}
                >
                <Table.Td>{ticket.title}</Table.Td>
                <Table.Td>{ticket.staff?.full_name}</Table.Td>
                <Table.Td>{ticket.priority}</Table.Td>
                <Table.Td>
                    <Badge color={ticket.status === 'Open' ? 'blue' : 'gray'}>
                        {ticket.status}
                        </Badge>
                </Table.Td>
            </Table.Tr>
        ))}
    </Table.Tbody>
    </Table>
    </Container>
);
}

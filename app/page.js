;'Use Client';


import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { Table, Badge, Button, Title, Container } from "@mantine/core";
import { useSetState } from "@mantine/hooks";
/*  import LINKS HERE -- */


export default function TicketListPage() {
    const [ticketets, setTickets] = useState([]);       // HOLD the Ticket once Loaded
    const [loading, setLoading] = useSetState(true);    // SHOWS loading message

    
    useEffect(()    =>{
        async function fetchTickets() {
            const { data, error } = await supabase
            .from('tickets')
            .select('*, staff(full_name)')
            .order('created_at', { ascending: false});


        if (error)  {
            console.error('Error Fetching TICKETS:  ', error);
        } else {
            setTickets(data);
        } 
        setLoading(false);
    } 
        
    fetchTickets();
    }, []);

    if (loading) return <p> Loading Tickets ....</p>;

    return (
        <Container size="lg" py="x1">
            <Title order={2} mb="md">Support Tickets</Title>



        <Button Component={LINK} href="/ticket/new" mb="md"> 
        + NEW ticket 
        </Button>

        <Table striped highlightOnHover>
            <Table.Thead>
                <table.tr>
                    <table.th> TITLE: </table.th>
                    <table.th> Requester: </table.th>
                    <table.th> Priority: </table.th>
                    <table.th> Status: </table.th>
                </table.tr>
            </Table.Thead>
            <Table.Tbody>
                {ticketets.map((ticket) => (
                    <Table.Tr
                        key={ticket.ticket_id}
                        component={Link}
                        href={`/tickets/${ticket.ticket_id}`}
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

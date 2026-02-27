class GetTickets{
    constructor(page){
        this.page=page;
        this.AboutUs=page.getByRole('button', {name : 'About Us'});
        this.BuyTicket=page.getByRole('button', {name : 'Get Ticket'});
        



    }
}
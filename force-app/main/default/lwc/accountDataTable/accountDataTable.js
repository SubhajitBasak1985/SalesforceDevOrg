import { LightningElement, track, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';
import { NavigationMixin } from 'lightning/navigation';

export default class AccountDataTable extends LightningElement {
    @track accounts = [];
    @track filteredAccounts = [];
    @track searchTerm = '';
    
    columns = [
        { label: 'Account Name', fieldName: 'Name', type: 'text' },
        { label: 'Phone', fieldName: 'Phone', type: 'phone' },
        { label: 'Website', fieldName: 'Website', type: 'url' },
        { label: 'Industry', fieldName: 'Industry', type: 'text' },
        { label: 'Annual Revenue', fieldName: 'AnnualRevenue', type: 'currency' },
        { label: 'Type', fieldName: 'Type', type: 'text' }
    ];

    @wire(getAccounts)
    wiredAccounts({ error, data }) {
        if (data) {
            this.accounts = data;
            this.filteredAccounts = data;
        } else if (error) {
            console.error('Error fetching accounts:', error);
        }
    }

    handleSearch(event) {
        this.searchTerm = event.target.value;
        if (this.searchTerm) {
            this.filteredAccounts = this.accounts.filter(account => 
                account.Name.toLowerCase().includes(this.searchTerm.toLowerCase())
            );
        } else {
            this.filteredAccounts = this.accounts;
        }
    }

    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;
        
        switch (actionName) {
            case 'view':
                this.navigateToRecord(row.Id);
                break;
            default:
                break;
        }
    }

    navigateToRecord(recordId) {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: recordId,
                objectApiName: 'Account',
                actionName: 'view'
            }
        });
    }
}
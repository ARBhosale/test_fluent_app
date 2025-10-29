import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['5f83868387bc7690bf07400c8bbb35bc'],
    description: 'Default access control on x_snc_test_flu_sc_test_fluent_table',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_snc_test_flu_sc.test_fluent_table_user'],
    table: 'x_snc_test_flu_sc_test_fluent_table',
})

import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['4383868387bc7690bf07400c8bbb3597'],
    table: 'sys_app_module',
    data: {
        active: true,
        application: 'cf83868387bc7690bf07400c8bbb3547',
        link_type: 'LIST',
        mobile_title: 'Test Fluent Tables',
        mobile_view_name: 'Mobile',
        name: 'x_snc_test_flu_sc_test_fluent_table',
        override_menu_roles: false,
        require_confirmation: true,
        roles: 'x_snc_test_flu_sc.test_fluent_table_user' as any,
        sys_domain: 'global',
        sys_domain_path: '/',
        title: 'Test Fluent Tables',
        uncancelable: false,
    },
})

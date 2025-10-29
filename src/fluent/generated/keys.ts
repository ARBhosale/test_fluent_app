import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '1383868387bc7690bf07400c8bbb35e9': {
                        table: 'sys_security_acl'
                        id: '1383868387bc7690bf07400c8bbb35e9'
                    }
                    '1783868387bc7690bf07400c8bbb359f': {
                        table: 'sys_ui_module'
                        id: '1783868387bc7690bf07400c8bbb359f'
                    }
                    '4383868387bc7690bf07400c8bbb3597': {
                        table: 'sys_app_module'
                        id: '4383868387bc7690bf07400c8bbb3597'
                    }
                    '5783868387bc7690bf07400c8bbb35e1': {
                        table: 'sys_security_acl'
                        id: '5783868387bc7690bf07400c8bbb35e1'
                    }
                    '5f83868387bc7690bf07400c8bbb35bc': {
                        table: 'sys_security_acl'
                        id: '5f83868387bc7690bf07400c8bbb35bc'
                    }
                    '9383868387bc7690bf07400c8bbb35fd': {
                        table: 'sys_security_acl'
                        id: '9383868387bc7690bf07400c8bbb35fd'
                    }
                    '9783868387bc7690bf07400c8bbb359b': {
                        table: 'sys_ui_application'
                        id: '9783868387bc7690bf07400c8bbb359b'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'bc538b1d70b54fb29ecdf7db6e7e97c0'
                    }
                    cf83868387bc7690bf07400c8bbb3547: {
                        table: 'sys_app_application'
                        id: 'cf83868387bc7690bf07400c8bbb3547'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '4d15a9d94cba40b0af34d249b6dac7ca'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '016be0fc45ef4b2b9bdd1f43d4ca3019'
                        key: {
                            name: 'x_snc_test_flu_sc_test_fluent_table'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3783c68387bc7690bf07400c8bbb350f'
                        key: {
                            name: 'x_snc_test_flu_sc_test_fluent_table'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5383868387bc7690bf07400c8bbb35e5'
                        key: {
                            sys_security_acl: '5783868387bc7690bf07400c8bbb35e1'
                            sys_user_role: {
                                id: 'c783868387bc7690bf07400c8bbb353f'
                                key: {
                                    name: 'x_snc_test_flu_sc.test_fluent_table_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '630cd53fb64b441994b01c617c9360e5'
                        key: {
                            name: 'x_snc_test_flu_sc_test_fluent_table'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '78a9d18a8f13478682e8f567ac6fabc9'
                        key: {
                            name: 'x_snc_test_flu_sc_test_fluent_table'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9f83c68387bc7690bf07400c8bbb3500'
                        key: {
                            sys_security_acl: '9383868387bc7690bf07400c8bbb35fd'
                            sys_user_role: {
                                id: 'c783868387bc7690bf07400c8bbb353f'
                                key: {
                                    name: 'x_snc_test_flu_sc.test_fluent_table_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'c783868387bc7690bf07400c8bbb353f'
                        key: {
                            name: 'x_snc_test_flu_sc.test_fluent_table_user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd383868387bc7690bf07400c8bbb35f9'
                        key: {
                            sys_security_acl: '1383868387bc7690bf07400c8bbb35e9'
                            sys_user_role: {
                                id: 'c783868387bc7690bf07400c8bbb353f'
                                key: {
                                    name: 'x_snc_test_flu_sc.test_fluent_table_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'df83868387bc7690bf07400c8bbb35c2'
                        key: {
                            sys_security_acl: '5f83868387bc7690bf07400c8bbb35bc'
                            sys_user_role: {
                                id: 'c783868387bc7690bf07400c8bbb353f'
                                key: {
                                    name: 'x_snc_test_flu_sc.test_fluent_table_user'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}

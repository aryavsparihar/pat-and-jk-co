import * as migration_20260912_200332_initial from './20260912_200332_initial';
import * as migration_20260918_171527_admin_gate from './20260918_171527_admin_gate';
import * as migration_20260918_223130_add_technical_email from './20260918_223130_add_technical_email';
import * as migration_20260919_131846_add_business_email from './20260919_131846_add_business_email';
import * as migration_20260924_185422_add_visitor_count from './20260924_185422_add_visitor_count';
import * as migration_20260924_194443_add_venture_opening from './20260924_194443_add_venture_opening';
import * as migration_20260924_201500_phulhaar_mark_and_opening from './20260924_201500_phulhaar_mark_and_opening';
import * as migration_20261002_155740_add_rate_limits from './20261002_155740_add_rate_limits';
import * as migration_20261002_162508_add_office_address from './20261002_162508_add_office_address';
import * as migration_20261002_162600_fill_office_address from './20261002_162600_fill_office_address';
import * as migration_20261002_174436_members_and_applications from './20261002_174436_members_and_applications';
import * as migration_20261002_181529_application_forms from './20261002_181529_application_forms';
import * as migration_20261002_182949_paths_block from './20261002_182949_paths_block';
import * as migration_20261002_183507_applications_switch from './20261002_183507_applications_switch';
import * as migration_20261002_191825_kyc from './20261002_191825_kyc';
import * as migration_20261003_063513_storage_prefix from './20261003_063513_storage_prefix';
import * as migration_20261003_065247_kyc_legal_hold_event from './20261003_065247_kyc_legal_hold_event';
import * as migration_20261003_065900_kyc_aadhaar_optional from './20261003_065900_kyc_aadhaar_optional';
import * as migration_20261003_072617_kyc_identity_choice from './20261003_072617_kyc_identity_choice';
import * as migration_20261003_074020_member_portal from './20261003_074020_member_portal';
import * as migration_20261004_090000_collaborate_ways_in from './20261004_090000_collaborate_ways_in';
import * as migration_20261004_100000_payload_3_90 from './20261004_100000_payload_3_90';
import * as migration_20261006_121931_payout_details_on_sale from './20261006_121931_payout_details_on_sale';
import * as migration_20261006_153522_venture_theme from './20261006_153522_venture_theme';
import * as migration_20261006_153600_phulhaar_venture_theme from './20261006_153600_phulhaar_venture_theme';
import * as migration_20261007_153721_founder_feedback from './20261007_153721_founder_feedback';
import * as migration_20261011_073719_ipad_feedback from './20261011_073719_ipad_feedback';
import * as migration_20261013_170910_staff_sign_in_events from './20261013_170910_staff_sign_in_events';
import * as migration_20261013_171821_member_recent_sign_in from './20261013_171821_member_recent_sign_in';
import * as migration_20261013_185333_app_role_and_rls from './20261013_185333_app_role_and_rls';
import * as migration_20261014_033632_security_monitoring_events from './20261014_033632_security_monitoring_events';
import * as migration_20261014_105526_declined_applications from './20261014_105526_declined_applications';
import * as migration_20261016_182639_private_media_prefix from './20261016_182639_private_media_prefix';
import * as migration_20261016_183108_works_folder from './20261016_183108_works_folder';
import * as migration_20261017_093800_erase_people from './20261017_093800_erase_people';
import * as migration_20261017_100216_security_log_coverage from './20261017_100216_security_log_coverage';
import * as migration_20261017_194623_admin_panel_fixes from './20261017_194623_admin_panel_fixes';
import * as migration_20261019_065012_partner_onboarding from './20261019_065012_partner_onboarding';
import * as migration_20261110_150816_privacy_policy from './20261110_150816_privacy_policy';
import * as migration_20261112_090000_privacy_policy_v1 from './20261112_090000_privacy_policy_v1';
import * as migration_20261112_120000_agreement_executions from './20261112_120000_agreement_executions';
import * as migration_20261112_144353_consent_record from './20261112_144353_consent_record';
import * as migration_20261112_153424_dpdp_alerts from './20261112_153424_dpdp_alerts';
import * as migration_20261113_120000_brand_ampersand from './20261113_120000_brand_ampersand';
import * as migration_20261113_180241_help_tickets from './20261113_180241_help_tickets';
import * as migration_20261113_190000_remove_values_page from './20261113_190000_remove_values_page';
import * as migration_20261123_175146_help_ticket_status from './20261123_175146_help_ticket_status';
import * as migration_20261123_185440_per_id_standing from './20261123_185440_per_id_standing';
import * as migration_20261126_084142_help_ticket_follow_ups from './20261126_084142_help_ticket_follow_ups';
import * as migration_20261127_142211_journal_signature_and_categories from './20261127_142211_journal_signature_and_categories';
import * as migration_20261127_153939_member_country_change from './20261127_153939_member_country_change';
import * as migration_20261128_011652_contact_messages from './20261128_011652_contact_messages';
import * as migration_20261128_111507_artist_application_redesign from './20261128_111507_artist_application_redesign';
import * as migration_20261128_114125_trade_application_redesign from './20261128_114125_trade_application_redesign';
import * as migration_20261128_115403_guest_curators from './20261128_115403_guest_curators';
import * as migration_20261128_115500_applications_member_unless_curator from './20261128_115500_applications_member_unless_curator';
import * as migration_20261128_123032_identity_after_approval from './20261128_123032_identity_after_approval';
import * as migration_20261128_124235_payouts_abroad from './20261128_124235_payouts_abroad';
import * as migration_20261202_090000_journal_founder_wording from './20261202_090000_journal_founder_wording';
import * as migration_20261209_150308_header_footer_in_admin from './20261209_150308_header_footer_in_admin';
import * as migration_20261209_151000_header_footer_content from './20261209_151000_header_footer_content';
import * as migration_20261209_154911_house_sections from './20261209_154911_house_sections';
import * as migration_20261209_160000_home_in_admin from './20261209_160000_home_in_admin';
import * as migration_20261209_162351_venture_sections from './20261209_162351_venture_sections';
import * as migration_20261209_163148_work_with_us_options from './20261209_163148_work_with_us_options';
import * as migration_20261209_180000_work_with_us_in_admin from './20261209_180000_work_with_us_in_admin';
import * as migration_20261209_190000_house_pages_seo from './20261209_190000_house_pages_seo';
import * as migration_20261209_170000_house_pages_in_admin from './20261209_170000_house_pages_in_admin';

export const migrations = [
  {
    up: migration_20260912_200332_initial.up,
    down: migration_20260912_200332_initial.down,
    name: '20260912_200332_initial',
  },
  {
    up: migration_20260918_171527_admin_gate.up,
    down: migration_20260918_171527_admin_gate.down,
    name: '20260918_171527_admin_gate',
  },
  {
    up: migration_20260918_223130_add_technical_email.up,
    down: migration_20260918_223130_add_technical_email.down,
    name: '20260918_223130_add_technical_email',
  },
  {
    up: migration_20260919_131846_add_business_email.up,
    down: migration_20260919_131846_add_business_email.down,
    name: '20260919_131846_add_business_email',
  },
  {
    up: migration_20260924_185422_add_visitor_count.up,
    down: migration_20260924_185422_add_visitor_count.down,
    name: '20260924_185422_add_visitor_count',
  },
  {
    up: migration_20260924_194443_add_venture_opening.up,
    down: migration_20260924_194443_add_venture_opening.down,
    name: '20260924_194443_add_venture_opening',
  },
  {
    up: migration_20260924_201500_phulhaar_mark_and_opening.up,
    down: migration_20260924_201500_phulhaar_mark_and_opening.down,
    name: '20260924_201500_phulhaar_mark_and_opening',
  },
  {
    up: migration_20261002_155740_add_rate_limits.up,
    down: migration_20261002_155740_add_rate_limits.down,
    name: '20261002_155740_add_rate_limits',
  },
  {
    up: migration_20261002_162508_add_office_address.up,
    down: migration_20261002_162508_add_office_address.down,
    name: '20261002_162508_add_office_address',
  },
  {
    up: migration_20261002_162600_fill_office_address.up,
    down: migration_20261002_162600_fill_office_address.down,
    name: '20261002_162600_fill_office_address',
  },
  {
    up: migration_20261002_174436_members_and_applications.up,
    down: migration_20261002_174436_members_and_applications.down,
    name: '20261002_174436_members_and_applications',
  },
  {
    up: migration_20261002_181529_application_forms.up,
    down: migration_20261002_181529_application_forms.down,
    name: '20261002_181529_application_forms',
  },
  {
    up: migration_20261002_182949_paths_block.up,
    down: migration_20261002_182949_paths_block.down,
    name: '20261002_182949_paths_block',
  },
  {
    up: migration_20261002_183507_applications_switch.up,
    down: migration_20261002_183507_applications_switch.down,
    name: '20261002_183507_applications_switch',
  },
  {
    up: migration_20261002_191825_kyc.up,
    down: migration_20261002_191825_kyc.down,
    name: '20261002_191825_kyc',
  },
  {
    up: migration_20261003_063513_storage_prefix.up,
    down: migration_20261003_063513_storage_prefix.down,
    name: '20261003_063513_storage_prefix',
  },
  {
    up: migration_20261003_065247_kyc_legal_hold_event.up,
    down: migration_20261003_065247_kyc_legal_hold_event.down,
    name: '20261003_065247_kyc_legal_hold_event',
  },
  {
    up: migration_20261003_065900_kyc_aadhaar_optional.up,
    down: migration_20261003_065900_kyc_aadhaar_optional.down,
    name: '20261003_065900_kyc_aadhaar_optional',
  },
  {
    up: migration_20261003_072617_kyc_identity_choice.up,
    down: migration_20261003_072617_kyc_identity_choice.down,
    name: '20261003_072617_kyc_identity_choice',
  },
  {
    up: migration_20261003_074020_member_portal.up,
    down: migration_20261003_074020_member_portal.down,
    name: '20261003_074020_member_portal',
  },
  {
    up: migration_20261004_090000_collaborate_ways_in.up,
    down: migration_20261004_090000_collaborate_ways_in.down,
    name: '20261004_090000_collaborate_ways_in',
  },
  {
    up: migration_20261004_100000_payload_3_90.up,
    down: migration_20261004_100000_payload_3_90.down,
    name: '20261004_100000_payload_3_90',
  },
  {
    up: migration_20261006_121931_payout_details_on_sale.up,
    down: migration_20261006_121931_payout_details_on_sale.down,
    name: '20261006_121931_payout_details_on_sale',
  },
  {
    up: migration_20261006_153522_venture_theme.up,
    down: migration_20261006_153522_venture_theme.down,
    name: '20261006_153522_venture_theme',
  },
  {
    up: migration_20261006_153600_phulhaar_venture_theme.up,
    down: migration_20261006_153600_phulhaar_venture_theme.down,
    name: '20261006_153600_phulhaar_venture_theme',
  },
  {
    up: migration_20261007_153721_founder_feedback.up,
    down: migration_20261007_153721_founder_feedback.down,
    name: '20261007_153721_founder_feedback',
  },
  {
    up: migration_20261011_073719_ipad_feedback.up,
    down: migration_20261011_073719_ipad_feedback.down,
    name: '20261011_073719_ipad_feedback',
  },
  {
    up: migration_20261013_170910_staff_sign_in_events.up,
    down: migration_20261013_170910_staff_sign_in_events.down,
    name: '20261013_170910_staff_sign_in_events',
  },
  {
    up: migration_20261013_171821_member_recent_sign_in.up,
    down: migration_20261013_171821_member_recent_sign_in.down,
    name: '20261013_171821_member_recent_sign_in',
  },
  {
    up: migration_20261013_185333_app_role_and_rls.up,
    down: migration_20261013_185333_app_role_and_rls.down,
    name: '20261013_185333_app_role_and_rls',
  },
  {
    up: migration_20261014_033632_security_monitoring_events.up,
    down: migration_20261014_033632_security_monitoring_events.down,
    name: '20261014_033632_security_monitoring_events',
  },
  {
    up: migration_20261014_105526_declined_applications.up,
    down: migration_20261014_105526_declined_applications.down,
    name: '20261014_105526_declined_applications',
  },
  {
    up: migration_20261016_182639_private_media_prefix.up,
    down: migration_20261016_182639_private_media_prefix.down,
    name: '20261016_182639_private_media_prefix',
  },
  {
    up: migration_20261016_183108_works_folder.up,
    down: migration_20261016_183108_works_folder.down,
    name: '20261016_183108_works_folder',
  },
  {
    up: migration_20261017_093800_erase_people.up,
    down: migration_20261017_093800_erase_people.down,
    name: '20261017_093800_erase_people',
  },
  {
    up: migration_20261017_100216_security_log_coverage.up,
    down: migration_20261017_100216_security_log_coverage.down,
    name: '20261017_100216_security_log_coverage',
  },
  {
    up: migration_20261017_194623_admin_panel_fixes.up,
    down: migration_20261017_194623_admin_panel_fixes.down,
    name: '20261017_194623_admin_panel_fixes',
  },
  {
    up: migration_20261019_065012_partner_onboarding.up,
    down: migration_20261019_065012_partner_onboarding.down,
    name: '20261019_065012_partner_onboarding',
  },
  {
    up: migration_20261110_150816_privacy_policy.up,
    down: migration_20261110_150816_privacy_policy.down,
    name: '20261110_150816_privacy_policy',
  },
  {
    up: migration_20261112_090000_privacy_policy_v1.up,
    down: migration_20261112_090000_privacy_policy_v1.down,
    name: '20261112_090000_privacy_policy_v1',
  },
  {
    up: migration_20261112_120000_agreement_executions.up,
    down: migration_20261112_120000_agreement_executions.down,
    name: '20261112_120000_agreement_executions',
  },
  {
    up: migration_20261112_144353_consent_record.up,
    down: migration_20261112_144353_consent_record.down,
    name: '20261112_144353_consent_record',
  },
  {
    up: migration_20261112_153424_dpdp_alerts.up,
    down: migration_20261112_153424_dpdp_alerts.down,
    name: '20261112_153424_dpdp_alerts',
  },
  {
    up: migration_20261113_120000_brand_ampersand.up,
    down: migration_20261113_120000_brand_ampersand.down,
    name: '20261113_120000_brand_ampersand',
  },
  {
    up: migration_20261113_180241_help_tickets.up,
    down: migration_20261113_180241_help_tickets.down,
    name: '20261113_180241_help_tickets',
  },
  {
    up: migration_20261113_190000_remove_values_page.up,
    down: migration_20261113_190000_remove_values_page.down,
    name: '20261113_190000_remove_values_page',
  },
  {
    up: migration_20261123_175146_help_ticket_status.up,
    down: migration_20261123_175146_help_ticket_status.down,
    name: '20261123_175146_help_ticket_status',
  },
  {
    up: migration_20261123_185440_per_id_standing.up,
    down: migration_20261123_185440_per_id_standing.down,
    name: '20261123_185440_per_id_standing',
  },
  {
    up: migration_20261126_084142_help_ticket_follow_ups.up,
    down: migration_20261126_084142_help_ticket_follow_ups.down,
    name: '20261126_084142_help_ticket_follow_ups',
  },
  {
    up: migration_20261127_142211_journal_signature_and_categories.up,
    down: migration_20261127_142211_journal_signature_and_categories.down,
    name: '20261127_142211_journal_signature_and_categories',
  },
  {
    up: migration_20261127_153939_member_country_change.up,
    down: migration_20261127_153939_member_country_change.down,
    name: '20261127_153939_member_country_change',
  },
  {
    up: migration_20261128_011652_contact_messages.up,
    down: migration_20261128_011652_contact_messages.down,
    name: '20261128_011652_contact_messages',
  },
  {
    up: migration_20261128_111507_artist_application_redesign.up,
    down: migration_20261128_111507_artist_application_redesign.down,
    name: '20261128_111507_artist_application_redesign',
  },
  {
    up: migration_20261128_114125_trade_application_redesign.up,
    down: migration_20261128_114125_trade_application_redesign.down,
    name: '20261128_114125_trade_application_redesign',
  },
  {
    up: migration_20261128_115403_guest_curators.up,
    down: migration_20261128_115403_guest_curators.down,
    name: '20261128_115403_guest_curators',
  },
  {
    up: migration_20261128_115500_applications_member_unless_curator.up,
    down: migration_20261128_115500_applications_member_unless_curator.down,
    name: '20261128_115500_applications_member_unless_curator',
  },
  {
    up: migration_20261128_123032_identity_after_approval.up,
    down: migration_20261128_123032_identity_after_approval.down,
    name: '20261128_123032_identity_after_approval',
  },
  {
    up: migration_20261128_124235_payouts_abroad.up,
    down: migration_20261128_124235_payouts_abroad.down,
    name: '20261128_124235_payouts_abroad',
  },
  {
    up: migration_20261202_090000_journal_founder_wording.up,
    down: migration_20261202_090000_journal_founder_wording.down,
    name: '20261202_090000_journal_founder_wording',
  },
  {
    up: migration_20261209_150308_header_footer_in_admin.up,
    down: migration_20261209_150308_header_footer_in_admin.down,
    name: '20261209_150308_header_footer_in_admin',
  },
  {
    up: migration_20261209_151000_header_footer_content.up,
    down: migration_20261209_151000_header_footer_content.down,
    name: '20261209_151000_header_footer_content',
  },
  {
    up: migration_20261209_154911_house_sections.up,
    down: migration_20261209_154911_house_sections.down,
    name: '20261209_154911_house_sections',
  },
  {
    up: migration_20261209_160000_home_in_admin.up,
    down: migration_20261209_160000_home_in_admin.down,
    name: '20261209_160000_home_in_admin',
  },
  {
    up: migration_20261209_162351_venture_sections.up,
    down: migration_20261209_162351_venture_sections.down,
    name: '20261209_162351_venture_sections',
  },
  {
    up: migration_20261209_163148_work_with_us_options.up,
    down: migration_20261209_163148_work_with_us_options.down,
    name: '20261209_163148_work_with_us_options',
  },
  {
    up: migration_20261209_170000_house_pages_in_admin.up,
    down: migration_20261209_170000_house_pages_in_admin.down,
    name: '20261209_170000_house_pages_in_admin'
  },
  {
    up: migration_20261209_180000_work_with_us_in_admin.up,
    down: migration_20261209_180000_work_with_us_in_admin.down,
    name: '20261209_180000_work_with_us_in_admin',
  },
  {
    up: migration_20261209_190000_house_pages_seo.up,
    down: migration_20261209_190000_house_pages_seo.down,
    name: '20261209_190000_house_pages_seo',
  },
];

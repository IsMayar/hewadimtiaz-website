import { useTranslation } from 'react-i18next'
import PageHeader from '@/components/shared/PageHeader'

export default function PrivacyPage() {
  const { t } = useTranslation()
  return <PageHeader title={t("Privacy policy")} description={t("The privacy policy will be published before the website launches.")} />
}

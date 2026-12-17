import { createSectionPage } from "../_components/section-page"

const page = createSectionPage("contact")

export const generateMetadata = page.generateMetadata

export default function ContactPage(props: PageProps<"/[locale]/contact">) {
  return (
    <div id="booking" className="scroll-mt-16 lg:scroll-mt-20">
      <page.SectionPage {...props} />
    </div>
  )
}

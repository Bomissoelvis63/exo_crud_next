import Link from "next/link"
import Button from "@/app/components/ui/button/Button"
import { ArrowRight, BookOpen, Building2, GraduationCap } from "lucide-react"
import BenefitCard from "@/app/components/benefitcard/BenefitCard";
import FeatureCard from "@/app/components/featurecard/FeatureCard";
import FooterComponent from "@/app/components/footercomponent/FooterComponent";
import HeaderComponent from "@/app/components/headercomponent/HeaderComponent";



export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeaderComponent />
      <main className="flex-grow">
        <section className="bg-blue-600 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Simplifiez le placement des étudiants en stage</h1>
            <p className="text-xl mb-8">
              Connectez efficacement les étudiants, les entreprises et les établissements d&rsquo;enseignement supérieur
            </p>
            <Link href="/testform" className="inline-block">
              <Button className="bg-white md:text-blue-600 hover:bg-blue-50">
                Commencer maint
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>

        <section id="features" className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Fonctionnalités principales</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<GraduationCap className="h-12 w-12 text-blue-600" />}
                title="Espace Étudiants"
                description="Créez votre profil, suivez les étapes de votre stage et accédez à des ressources de formation."
              />
              <FeatureCard
                icon={<Building2 className="h-12 w-12 text-blue-600" />}
                title="Espace Entreprises"
                description="Gérez vos offres de stage, évaluez les stagiaires et bénéficiez d&rsquo;un suivi complet."
              />
              <FeatureCard
                icon={<BookOpen className="h-12 w-12 text-blue-600" />}
                title="Espace École"
                description="Suivez le placement et la progression de vos étudiants, accédez à des statistiques détaillées."
              />
            </div>
          </div>
        </section>

        <section id="benefits" className="bg-gray-100 py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Pourquoi choisir ic-STAGE ?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <BenefitCard
                title="Processus simplifié"
                description="Automatisez et optimisez le placement des étudiants en stage, gagnez du temps et de l&rsquo;efficacité."
              />
              <BenefitCard
                title="Suivi transparent"
                description="Bénéficiez d&rsquo;un suivi complet et en temps réel de toutes les étapes du stage jusqu&rsquo;à la validation du BTS."
              />
              <BenefitCard
                title="Communication facilitée"
                description="Utilisez notre messagerie interne pour une communication fluide entre tous les acteurs du stage."
              />
              <BenefitCard
                title="Analyse et reporting"
                description="Accédez à des statistiques détaillées et des rapports pour améliorer continuellement vos processus."
              />
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">Prêt à optimiser vos placements en stage ?</h2>
            <Button className="bg-blue-600 text-white hover:bg-blue-700">
              Créer un compte gratuitement
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>
      </main>
      <FooterComponent />
    </div>
  )
}





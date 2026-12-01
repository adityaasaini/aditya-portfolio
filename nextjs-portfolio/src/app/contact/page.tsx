import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { getPublicProfile, getPublicResume } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [profile, resume] = await Promise.all([
    getPublicProfile(),
    getPublicResume(),
  ]);

  return (
    <div className="bg-[#050505] min-h-screen text-white">
      <Navbar
        resumeDownloadUrl={resume.downloadUrl}
        resumeIsExternal={resume.isExternalDrive}
      />

      <section className="pt-40 pb-12 relative overflow-hidden text-center px-5">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-64 bg-[#00b894] rounded-full mix-blend-screen filter blur-[200px] opacity-10" />
        <div className="container mx-auto relative z-10" data-aos="zoom-out">
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            Let&apos;s <span className="glow-text">Connect</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or just want to say hi? I&apos;d love to hear from you. My
            inbox is always open for new opportunities.
          </p>
        </div>
      </section>

      <section className="py-12 px-5 relative z-10 mb-20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div
                className="glass-panel p-8 flex flex-col items-center text-center group"
                data-aos="fade-right"
                data-aos-delay="100"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#00b894]/10 flex items-center justify-center text-[#00b894] text-2xl mb-5 group-hover:bg-[#00b894] group-hover:text-black transition-all duration-300">
                  <i className="fa fa-map-marker" />
                </div>
                <h4 className="text-xl font-bold mb-2">Location</h4>
                <p className="text-gray-400 leading-relaxed">
                  {profile.location}
                  <br />
                  India
                </p>
              </div>

              <div
                className="glass-panel p-8 flex flex-col items-center text-center group"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#00b894]/10 flex items-center justify-center text-[#00b894] text-2xl mb-5 group-hover:bg-[#00b894] group-hover:text-black transition-all duration-300">
                  <i className="fa fa-envelope" />
                </div>
                <h4 className="text-xl font-bold mb-2">Email</h4>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-gray-400 hover:text-[#00b894] transition break-all no-underline"
                >
                  {profile.email}
                </a>
              </div>

              <div
                className="glass-panel p-8 flex flex-col items-center text-center group"
                data-aos="fade-right"
                data-aos-delay="300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#00b894]/10 flex items-center justify-center text-[#00b894] text-2xl mb-5 group-hover:bg-[#00b894] group-hover:text-black transition-all duration-300">
                  <i className="fa fa-briefcase" />
                </div>
                <h4 className="text-xl font-bold mb-2">Work</h4>
                <p className="text-gray-400 leading-relaxed">{profile.availabilityText}</p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div
                className="glass-panel p-8 md:p-12 h-full"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
                  Send Message{" "}
                  <span className="w-10 h-[2px] bg-[#00b894] hidden md:inline-block" />
                </h3>
                <ContactForm />
              </div>
            </div>
          </div>

          <div className="mt-16" data-aos="zoom-in" data-aos-delay="200">
            <div className="glass-panel p-3 overflow-hidden h-[300px] md:h-[400px] border-[#00b894]/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.38256243113!2d75.6504692735232!3d26.88544791796718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adb4ad9fd21%3A0xad3fc4213c93981d!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1710480000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "18px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Jaipur Location Map"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer
        githubUrl={profile.githubUrl}
        linkedinUrl={profile.linkedinUrl}
        fullName={profile.fullName}
      />
    </div>
  );
}

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {

  return (

    <section
      id="contact"
      className="py-32 max-w-6xl mx-auto"
    >

      <h2 className="text-5xl font-bold text-center">
        Contact Me
      </h2>

      <div className="grid md:grid-cols-2 gap-10 mt-16">

        {/* Left Side */}

        <div>

          <h3 className="text-2xl font-bold">
            Let's Build Something Amazing
          </h3>

          <div className="mt-8 space-y-4">

            <p>
              📧 yash.agrawal0303@gmail.com
            </p>

            <p>
              📱 +91 8303712070
            </p>

            <p>
              💻 GitHub
            </p>

            <p>
              🔗 LinkedIn
            </p>

          </div>

        </div>

        {/* Right Side */}

        <form className="space-y-4">

          <Input
            placeholder="Your Name"
          />

          <Input
            placeholder="Email"
          />

          <Input
            placeholder="Subject"
          />

          <Textarea
            placeholder="Message"
          />

          <button
            className="bg-blue-600 px-8 py-3 rounded-xl"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}
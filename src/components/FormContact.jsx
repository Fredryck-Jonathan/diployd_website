// Make sure to run npm install @formspree/react
// For more help visit https://formspr.ee/react-help

import { useForm, ValidationError } from '@formspree/react';

function ContactForm() {
  const [state, handleSubmit] = useForm("mgvbgdbn");
  if (state.succeeded) {
      return <p>Thanks for joining!</p>;
  }
  return (
    <form className='form-contact' onSubmit={handleSubmit}>
      
      <div className='form-contact__one-div'>
        <label htmlFor="name">
          Nom complet
        </label>
        <input
          id="name"
          type="name" 
          name="name"
        />
        <ValidationError 
          prefix="Name" 
          field="name"
          errors={state.errors}
        />
      </div>
      
      
      
      <div className='form-contact__one-div'>
        <label htmlFor="email">
          Adresse Email
        </label>
        <input
          id="email"
          type="email" 
          name="email"
        />
        <ValidationError 
          prefix="Email" 
          field="email"
          errors={state.errors}
        />
      </div>


      <div className='form-contact__one-div'>
        <label htmlFor="phone_number">
          Nom complet
        </label>
        <input
          id="phone_number"
          type="phone_number" 
          name="phone_number"
        />
        <ValidationError 
          prefix="Phone_number" 
          field="phone_number"
          errors={state.errors}
        />
      </div>


      <div className='form-contact__one-div'>
        <label htmlFor="objectif_projet">
          Objectif du contact
        </label>
        <input
          id="objectif_projet"
          type="objectif_projet" 
          name="objectif_projet"
        />
        <ValidationError 
          prefix="Objectif_projet" 
          field="objectif_projet"
          errors={state.errors}
        />
      </div>


      <div className='form-contact__one-div'>
        <label htmlFor="description_projet">
          Description du projet
        </label>
        <input
          id="description_projet"
          type="description_projet" 
          name="description_projet"
        />
        <ValidationError 
          prefix="Description_projet" 
          field="description_projet"
          errors={state.errors}
        />
      </div>


      <div className='form-contact__one-div'>
        <label htmlFor="commentaires">
          Commentaires
        </label>
        <input
          id="commentaires"
          type="commentaires" 
          name="commentaires"
        />
        <ValidationError 
          prefix="Commentaires" 
          field="commentaires"
          errors={state.errors}
        />
      </div>



      <button type="submit" disabled={state.submitting}>
        Envoyer
      </button>
    </form>
  );
}

function FormContact() {
  return (
    <ContactForm />
  );
}

export default FormContact;